export type ProsthesisStatus = 'pendente' | 'concluida' | 'laboratorio';

export interface Prosthesis {
  id: string;
  patient: string;
  type: string;
  paidAmount: number;
  totalAmount: number;
  status: ProsthesisStatus;
  stage: string;
  dueDate?: string;
  sentToLab?: boolean;
}

export interface ProcessUpdate {
  id: string;
  description: string;
  date: string;
  status: ProsthesisStatus;
}
