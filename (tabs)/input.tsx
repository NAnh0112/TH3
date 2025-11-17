import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function InputDisplayScreen() {
  const [text, setText] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.label}>Nhập nội dung</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập nội dung..."
        value={text}
        onChangeText={setText}
      />

      <View style={styles.preview}>
        <Text style={styles.previewTitle}>Nội dung đang gõ:</Text>
        <Text style={styles.previewText}>{text.length ? text : 'Chưa có nội dung'}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  preview: { marginTop: 20 },
  previewTitle: { fontSize: 16, fontWeight: '600', marginBottom: 6 },
  previewText: { fontSize: 16, color: '#333' },
});
