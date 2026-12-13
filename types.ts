
export interface Message {
  role: 'user' | 'model';
  text: string;
  cost?: number;
}