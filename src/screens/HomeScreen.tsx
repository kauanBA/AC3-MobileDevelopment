import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View, } from "react-native";

import {
  NativeStackScreenProps,
} from "@react-navigation/native-stack";

import { Expense, RootStackParamList,} from "../types/types";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Gastos"
> & {
  expenses: Expense[];
  removeExpense: (id: string) => void;
};

export default function HomeScreen({
  navigation,
  expenses,
  removeExpense,
}: Props) {
  const total = expenses.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.total}>
        Total gasto: R$ {total.toFixed(2)}
      </Text>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() =>
          navigation.navigate("Adicionar Gasto")
        }
      >
        <Text style={styles.addButtonText}>
          + Novo Gasto
        </Text>
      </TouchableOpacity>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Nenhum gasto cadastrado.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View>
              <Text style={styles.description}>
                {item.description}
              </Text>

              <Text style={styles.value}>
                R$ {item.value.toFixed(2)}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() =>
                removeExpense(item.id)
              }
            >
              <Text style={styles.deleteText}>
                Excluir
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },

  total: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  addButton: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: "center",
  },

  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  item: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  description: {
    fontSize: 18,
    fontWeight: "bold",
  },

  value: {
    marginTop: 5,
    fontSize: 16,
    color: "#555",
  },

  deleteButton: {
    backgroundColor: "#ff4444",
    padding: 10,
    borderRadius: 6,
  },

  deleteText: {
    color: "#fff",
    fontWeight: "bold",
  },

  empty: {
    textAlign: "center",
    marginTop: 50,
    color: "#888",
  },
});