import React, { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';

type WeatherData = {
  temperature: number;
  windspeed: number;
};

export default function WeatherScreen() {
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<WeatherData | null>(null);

  const fetchWeather = () => {
    setError('');
    setData(null);
    if (!city.trim()) {
      setError('Vui lòng nhập tên thành phố.');
      return;
    }

    setLoading(true);
    // UI-only: simulate API call
    setTimeout(() => {
      // mock result depends on city length just to vary values
      const temp = 20 + (city.length % 10);
      const wind = Math.round((2 + (city.length % 5)) * 10) / 10;
      setData({ temperature: temp, windspeed: wind });
      setLoading(false);
    }, 1200);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Xem thời tiết (UI-only)</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập tên thành phố"
        value={city}
        onChangeText={setCity}
      />

      {!!error && <Text style={styles.error}>{error}</Text>}

      <Pressable style={styles.button} onPress={fetchWeather}>
        <Text style={styles.buttonText}>Xem thời tiết</Text>
      </Pressable>

      <View style={styles.result}>
        {loading && <Text style={styles.loading}>Đang tải...</Text>}

        {!loading && data && (
          <>
            <Text style={styles.resultText}>Nhiệt độ hiện tại: {data.temperature}°C</Text>
            <Text style={styles.resultText}>Tốc độ gió: {data.windspeed} m/s</Text>
          </>
        )}

        {!loading && !data && !error && <Text style={styles.hint}>Nhập thành phố và nhấn "Xem thời tiết"</Text>}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, fontSize: 16 },
  button: { backgroundColor: '#0A84FF', padding: 12, borderRadius: 8, marginTop: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' },
  error: { color: '#C80000', marginTop: 8 },
  result: { marginTop: 20 },
  loading: { fontStyle: 'italic' },
  resultText: { fontSize: 16, marginBottom: 8 },
  hint: { color: '#666' },
});
