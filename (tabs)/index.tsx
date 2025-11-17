import { Link } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ví dụ nhỏ</Text>

      <Link href="/input" asChild>
        <Pressable style={styles.button}> 
          <Text style={styles.buttonText}>1. Hiển Thị Nội Dung Nhập</Text>
        </Pressable>
      </Link>

      <Link href="/counter" asChild>
        <Pressable style={styles.button}> 
          <Text style={styles.buttonText}>2. Đếm Số Lần Nhấn Nút</Text>
        </Pressable>
      </Link>

      <Link href="/weather" asChild>
        <Pressable style={styles.button}> 
          <Text style={styles.buttonText}>3. Thời Tiết (UI only)</Text>
        </Pressable>
      </Link>

      <Link href="/todo" asChild>
        <Pressable style={styles.button}> 
          <Text style={styles.buttonText}>4. To-Do (Danh sách công việc)</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#0A84FF',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginVertical: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
});
