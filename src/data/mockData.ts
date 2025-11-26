import { Prosthesis, ProcessUpdate } from '../types';

export const prostheses: Prosthesis[] = [
  {
    id: 'P-1024',
    patient: 'Maria Souza',
    type: 'Ponte Fixa',
    paidAmount: 750,
    totalAmount: 1800,
    status: 'pendente',
    stage: 'Aguardando envio para laboratório',
    dueDate: '2024-12-02',
    sentToLab: false,
  },
  {
    id: 'P-1025',
    patient: 'João Silva',
    type: 'Prótese Total',
    paidAmount: 1200,
    totalAmount: 2500,
    status: 'laboratorio',
    stage: 'Em enceramento - laboratório',
    dueDate: '2024-11-30',
    sentToLab: true,
  },
  {
    id: 'P-1026',
    patient: 'Lucas Pereira',
    type: 'PPR',
    paidAmount: 2300,
    totalAmount: 2300,
    status: 'concluida',
    stage: 'Entrega realizada',
    sentToLab: true,
  },
];

export const processUpdates: ProcessUpdate[] = [
  {
    id: 'PU-01',
    description: 'Prótese P-1024 em enceramento, aguardando prova estética.',
    date: '2024-11-24',
    status: 'laboratorio',
  },
  {
    id: 'PU-02',
    description: 'P-1026 montada em articulador, retorno marcado.',
    date: '2024-11-22',
    status: 'pendente',
  },
  {
    id: 'PU-03',
    description: 'Pagamento final recebido de Lucas Pereira.',
    date: '2024-11-20',
    status: 'concluida',
  },
];
