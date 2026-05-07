import React, { useState } from "react";

import { StyleSheet, Text, TextInput, TouchableOpacity, View, } from "react-native";

import {
  NativeStackScreenProps,
} from "@react-navigation/native-stack";

import { Expense, RootStackParamList,} from "../types/types";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Adicionar Gasto"
> & {
  addExpense: (expense: Expense) => void;
};

export default function AddExpenseScreen({
  navigation,
  addExpense,
}: Props) {
  const [description, setDescription] =
    useState<string>("");

  const [value, setValue] =
    useState<string>("");

  const [error, setError] =
    useState<string>("");

  const handleSave = () => {
    if (
      description.trim() === "" ||
      Number(value) <= 0
    ) {
      setError(
        "Preencha a descrição e informe um valor maior que zero."
      );

      return;
    }

    const newExpense: Expense = {
      id: Date.now().toString(),
      description,
      value: Number(value),
    };

    addExpense(newExpense);

    setDescription("");
    setValue("");
    setError("");

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        Descrição
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ex: Mercado"
        value={description}
        onChangeText={setDescription}
      />

      <Text style={styles.label}>
        Valor
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ex: 50"
        keyboardType="numeric"
        value={value}
        onChangeText={setValue}
      />

      {error !== "" && (
        <Text style={styles.error}>
          {error}
        </Text>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={handleSave}
      >
        <Text style={styles.buttonText}>
          Salvar
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },

  label: {
    fontSize: 18,
    marginBottom: 8,
    fontWeight: "bold",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },

  error: {
    color: "red",
    marginBottom: 15,
    fontWeight: "bold",
  },

  button: {
    backgroundColor: "#2196F3",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});