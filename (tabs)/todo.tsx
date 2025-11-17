import React, { useState } from 'react';
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function TodoScreen() {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [todos, setTodos] = useState<string[]>([]);

  const addTodo = () => {
    setError('');
    if (!text.trim()) {
      setError('Vui lòng nhập tên công việc.');
      return;
    }
    setTodos(prev => [...prev, text.trim()]);
    setText('');
  };

  const removeTodo = (index: number) => {
    setTodos(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>To-Do</Text>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Tên công việc"
          value={text}
          onChangeText={setText}
        />

        <Pressable style={styles.addButton} onPress={addTodo}>
          <Text style={styles.addText}>Thêm việc</Text>
        </Pressable>
      </View>

      {!!error && <Text style={styles.error}>{error}</Text>}

      <FlatList
        style={styles.list}
        data={todos}
        keyExtractor={(item, idx) => `${idx}-${item}`}
        renderItem={({ item, index }) => (
          <Pressable onPress={() => removeTodo(index)} style={styles.todoItem}>
            <Text style={styles.todoText}>{item}</Text>
            <Text style={styles.todoSmall}>(chạm để xoá)</Text>
          </Pressable>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Chưa có công việc</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 12 },
  row: { flexDirection: 'row', gap: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  addButton: { backgroundColor: '#34C759', paddingHorizontal: 12, justifyContent: 'center', borderRadius: 8, marginLeft: 8 },
  addText: { color: 'white', fontWeight: '600' },
  error: { color: '#C80000', marginTop: 8 },
  list: { marginTop: 16 },
  todoItem: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#eee', marginBottom: 8 },
  todoText: { fontSize: 16 },
  todoSmall: { fontSize: 12, color: '#666', marginTop: 4 },
  empty: { color: '#666' },
});
