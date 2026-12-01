// Воробей Ілля, група IT-31
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme';

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const theme = useTheme();

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // Очищення таймера під час демонтування компонента
    return () => clearInterval(id);
  }, []);

  return (
    <View style={[styles.block, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Text style={[styles.text, { color: theme.text }]}>Минуло секунд: {seconds}</Text>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => setSeconds(0)}
      >
        <Text style={styles.buttonText}>Скинути таймер</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { padding: 16, borderWidth: 1, borderRadius: 14, alignItems: 'center', gap: 12 },
  text: { fontSize: 20, fontWeight: '600' },
  button: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10, backgroundColor: '#7c3aed' },
  buttonPressed: { opacity: 0.6 },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
});
