import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Link } from 'expo-router';
import { HistoryContext } from './context/HistoryContext';

export default function History() {
  const { history } = useContext(HistoryContext);

  return (
    <View style={styles.container}>
      {history.length === 0 ? (
        <Text>История пуста</Text>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => (
            <Text style={styles.item}>
              {item.expression} = {item.result}
            </Text>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    padding: 20,
  },
  back: {
    marginBottom: 10,
  },
  backText: {
    color: '#fff',
    fontSize: 16,
  },
  title: {
    color: '#fff',
    fontSize: 26,
    marginBottom: 10,
  },
  empty: {
    color: '#aaa',
    fontSize: 18,
  },
  item: {
    color: '#fff',
    fontSize: 20,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
});
