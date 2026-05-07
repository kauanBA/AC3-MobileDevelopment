import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useState } from "react";

import AddExpenseScreen from "../src/screens/AddExpenseScreen";
import HomeScreen from "../src/screens/HomeScreen";

export interface Expense {
  id: string;
  description: string;
  value: number;
}

export type RootStackParamList = {
  Gastos: undefined;
  "Adicionar Gasto": undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const addExpense = (expense: Expense) => {
    setExpenses((prev) => [...prev, expense]);
  };

  const removeExpense = (id: string) => {
    setExpenses((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
      <Stack.Navigator>
        <Stack.Screen name="Gastos">
          {(props) => (
            <HomeScreen
              {...props}
              expenses={expenses}
              removeExpense={removeExpense}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Adicionar Gasto">
          {(props) => (
            <AddExpenseScreen
              {...props}
              addExpense={addExpense}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
  );
}