export interface Expense {
  id: string;
  description: string;
  value: number;
}

export type RootStackParamList = {
  Gastos: undefined;
  "Adicionar Gasto": undefined;
};