import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { v4 as uuid } from 'uuid';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

const db = {
  users: [
    { id: '1', nome: 'Admin', email: 'admin@clinic.com', senha_hash: bcrypt.hashSync('admin123', 10), role: 'admin' },
  ],
  patients: [],
  prosteses: [],
  financeiro: [],
  logs: [],
};

const logAction = (userId, acao, registroModificado) => {
  db.logs.push({ id: uuid(), user_id: userId, acao, data: new Date().toISOString(), registro_modificado: registroModificado });
};

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'Token ausente' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token inválido' });
  }
};

app.post('/auth/register', (req, res) => {
  const { nome, email, senha, role = 'assistente' } = req.body;
  if (!email || !senha || !nome) return res.status(400).json({ message: 'Dados obrigatórios ausentes' });
  if (db.users.find((u) => u.email === email)) return res.status(409).json({ message: 'Usuário já existe' });
  const senha_hash = bcrypt.hashSync(senha, 10);
  const user = { id: uuid(), nome, email, senha_hash, role };
  db.users.push(user);
  logAction(user.id, 'REGISTER_USER', `Novo usuário ${email}`);
  res.status(201).json({ id: user.id, nome, email, role });
});

app.post('/auth/login', (req, res) => {
  const { email, senha } = req.body;
  const user = db.users.find((u) => u.email === email);
  if (!user) return res.status(401).json({ message: 'Credenciais inválidas' });
  if (!bcrypt.compareSync(senha, user.senha_hash)) return res.status(401).json({ message: 'Credenciais inválidas' });
  const token = jwt.sign({ id: user.id, role: user.role, nome: user.nome }, JWT_SECRET, { expiresIn: '8h' });
  res.json({ token, user: { id: user.id, nome: user.nome, email: user.email, role: user.role } });
});

app.get('/auth/me', authMiddleware, (req, res) => {
  const user = db.users.find((u) => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
  res.json({ id: user.id, nome: user.nome, email: user.email, role: user.role });
});

app.post('/patients', authMiddleware, (req, res) => {
  const { nome, telefone, observacoes } = req.body;
  const patient = { id: uuid(), nome, telefone, observacoes };
  db.patients.push(patient);
  logAction(req.user.id, 'CREATE_PATIENT', patient.id);
  res.status(201).json(patient);
});

app.get('/patients', authMiddleware, (req, res) => {
  res.json(db.patients);
});

app.put('/patients/:id', authMiddleware, (req, res) => {
  const patient = db.patients.find((p) => p.id === req.params.id);
  if (!patient) return res.status(404).json({ message: 'Paciente não encontrado' });
  Object.assign(patient, req.body);
  logAction(req.user.id, 'UPDATE_PATIENT', patient.id);
  res.json(patient);
});

app.delete('/patients/:id', authMiddleware, (req, res) => {
  const index = db.patients.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Paciente não encontrado' });
  const [removed] = db.patients.splice(index, 1);
  logAction(req.user.id, 'DELETE_PATIENT', removed.id);
  res.status(204).send();
});

app.post('/prosteses', authMiddleware, (req, res) => {
  const { paciente_id, laboratorio, data_envio, data_prevista, data_retorno, valor_laboratorio, valor_cobrado, status } = req.body;
  const prostese = {
    id: uuid(),
    paciente_id,
    laboratorio,
    data_envio,
    data_prevista,
    data_retorno,
    valor_laboratorio,
    valor_cobrado,
    status: status || 'em_producao',
  };
  db.prosteses.push(prostese);
  db.financeiro.push({ id: uuid(), protese_id: prostese.id, valor_pago: 0, valor_restante: valor_cobrado || 0, status_pagamento: 'pendente', datas_pagamento: [] });
  logAction(req.user.id, 'CREATE_PROTESE', prostese.id);
  res.status(201).json(prostese);
});

app.get('/prosteses', authMiddleware, (req, res) => {
  res.json(db.prosteses);
});

app.get('/prosteses/:id', authMiddleware, (req, res) => {
  const prostese = db.prosteses.find((p) => p.id === req.params.id);
  if (!prostese) return res.status(404).json({ message: 'Prótese não encontrada' });
  res.json(prostese);
});

app.put('/prosteses/:id', authMiddleware, (req, res) => {
  const prostese = db.prosteses.find((p) => p.id === req.params.id);
  if (!prostese) return res.status(404).json({ message: 'Prótese não encontrada' });
  Object.assign(prostese, req.body);
  logAction(req.user.id, 'UPDATE_PROTESE', prostese.id);
  res.json(prostese);
});

app.put('/prosteses/:id/status', authMiddleware, (req, res) => {
  const prostese = db.prosteses.find((p) => p.id === req.params.id);
  if (!prostese) return res.status(404).json({ message: 'Prótese não encontrada' });
  prostese.status = req.body.status;
  logAction(req.user.id, 'UPDATE_STATUS', prostese.id);
  res.json(prostese);
});

app.delete('/prosteses/:id', authMiddleware, (req, res) => {
  const index = db.prosteses.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Prótese não encontrada' });
  const [removed] = db.prosteses.splice(index, 1);
  db.financeiro = db.financeiro.filter((f) => f.protese_id !== removed.id);
  logAction(req.user.id, 'DELETE_PROTESE', removed.id);
  res.status(204).send();
});

app.get('/financeiro', authMiddleware, (req, res) => {
  res.json(db.financeiro);
});

app.put('/financeiro/:id', authMiddleware, (req, res) => {
  const lancamento = db.financeiro.find((f) => f.id === req.params.id);
  if (!lancamento) return res.status(404).json({ message: 'Registro financeiro não encontrado' });
  Object.assign(lancamento, req.body);
  logAction(req.user.id, 'UPDATE_FINANCEIRO', lancamento.id);
  res.json(lancamento);
});

app.get('/financeiro/resumo', authMiddleware, (req, res) => {
  const total = db.financeiro.reduce(
    (acc, f) => {
      acc.pago += Number(f.valor_pago || 0);
      acc.restante += Number(f.valor_restante || 0);
      return acc;
    },
    { pago: 0, restante: 0 }
  );
  res.json({
    total_pago: total.pago,
    total_restante: total.restante,
    pendencias: db.financeiro.filter((f) => f.status_pagamento !== 'pago').length,
  });
});

app.get('/dashboard/status', authMiddleware, (req, res) => {
  const counts = db.prosteses.reduce((acc, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1;
    return acc;
  }, {});
  res.json(counts);
});

app.get('/dashboard/atrasadas', authMiddleware, (req, res) => {
  const atrasadas = db.prosteses.filter((p) => p.status === 'atrasado');
  res.json(atrasadas);
});

app.get('/dashboard/faturamento', authMiddleware, (req, res) => {
  const faturamento = db.prosteses.reduce((acc, p) => acc + Number(p.valor_cobrado || 0), 0);
  res.json({ faturamento_total: faturamento });
});

app.get('/dashboard/debitos', authMiddleware, (req, res) => {
  const debitos = db.financeiro.filter((f) => f.status_pagamento !== 'pago');
  res.json(debitos);
});

app.get('/dashboard/top-laboratorios', authMiddleware, (req, res) => {
  const labs = db.prosteses.reduce((acc, p) => {
    acc[p.laboratorio] = (acc[p.laboratorio] || 0) + 1;
    return acc;
  }, {});
  res.json(labs);
});

app.get('/dashboard/ticket-medio', authMiddleware, (req, res) => {
  if (!db.prosteses.length) return res.json({ ticket_medio: 0 });
  const total = db.prosteses.reduce((acc, p) => acc + Number(p.valor_cobrado || 0), 0);
  res.json({ ticket_medio: total / db.prosteses.length });
});

app.get('/logs', authMiddleware, (req, res) => {
  res.json(db.logs);
});

app.use((req, res) => {
  res.status(404).json({ message: 'Rota não encontrada' });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`API listening on port ${port}`);
});
