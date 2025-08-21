import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function CalculatorScreen() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]); // массив истории
  const [showHistory, setShowHistory] = useState(false);

  const handlePress = (value: string) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleEqual = () => {
    try {
      const result = eval(input); // ⚠️ eval не лучший вариант, но для теста сойдет
      const record = `${input} = ${result}`;
      setHistory((prev) => [record, ...prev]); // добавляем в начало истории
      setInput(String(result));
    } catch {
      setInput("Ошибка");
    }
  };

  return (
    <View style={styles.container}>
      {/* Кнопка показать/скрыть историю */}
      <TouchableOpacity
        style={styles.historyButton}
        onPress={() => setShowHistory(!showHistory)}
      >
        <Text style={styles.historyButtonText}>
          {showHistory ? "Скрыть историю" : "Показать историю"}
        </Text>
      </TouchableOpacity>

      {/* История */}
      {showHistory && (
        <ScrollView style={styles.historyContainer}>
          {history.map((item, index) => (
            <Text key={index} style={styles.historyItem}>
              {item}
            </Text>
          ))}
        </ScrollView>
      )}

      {/* Экран калькулятора */}
      <View style={styles.screen}>
        <Text style={styles.screenText}>{input || "0"}</Text>
      </View>

      {/* Кнопки */}
      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={handleClear}>
          <Text style={styles.buttonText}>C</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleDelete}>
          <Text style={styles.buttonText}>⌫</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => handlePress("/")}>
          <Text style={styles.buttonText}>÷</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={() => handlePress("7")}>
          <Text style={styles.buttonText}>7</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => handlePress("8")}>
          <Text style={styles.buttonText}>8</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => handlePress("9")}>
          <Text style={styles.buttonText}>9</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => handlePress("*")}>
          <Text style={styles.buttonText}>×</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={() => handlePress("4")}>
          <Text style={styles.buttonText}>4</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => handlePress("5")}>
          <Text style={styles.buttonText}>5</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => handlePress("6")}>
          <Text style={styles.buttonText}>6</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => handlePress("-")}>
          <Text style={styles.buttonText}>−</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={() => handlePress("1")}>
          <Text style={styles.buttonText}>1</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => handlePress("2")}>
          <Text style={styles.buttonText}>2</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => handlePress("3")}>
          <Text style={styles.buttonText}>3</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => handlePress("+")}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={() => handlePress("0")}>
          <Text style={styles.buttonText}>0</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => handlePress(".")}>
          <Text style={styles.buttonText}>.</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.equalButton]} onPress={handleEqual}>
          <Text style={styles.buttonText}>=</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "flex-end", backgroundColor: "#1e1e1e" },
  screen: { height: 100, justifyContent: "center", alignItems: "flex-end", marginBottom: 20 },
  screenText: { color: "white", fontSize: 40 },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  button: { flex: 1, height: 70, margin: 5, borderRadius: 10, backgroundColor: "#333", justifyContent: "center", alignItems: "center" },
  buttonText: { color: "white", fontSize: 28 },
  equalButton: { backgroundColor: "#ff9500" },
  historyButton: { alignSelf: "flex-start", marginBottom: 10 },
  historyButtonText: { color: "#00bfff", fontSize: 16 },
  historyContainer: { maxHeight: 150, marginBottom: 10, backgroundColor: "#2a2a2a", borderRadius: 8, padding: 8 },
  historyItem: { color: "#ccc", fontSize: 16, marginBottom: 4 },
});
