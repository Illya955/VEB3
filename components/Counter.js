// Воробей Ілля, група IT-31
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme';

export default function Counter() {
  const [count, setCount] = useState(0);
  const theme = useTheme();

  useEffect(() => {
    console.log('Значення лічильника змінилося:', count);
  }, [count]);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => Math.max(0, prev - 1));
  const reset = () => setCount(0);

  const buttonStyle = ({ pressed }) => [styles.button, pressed && styles.buttonPressed];

  return (
    <View style={[styles.block, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Text style={[styles.heading, { color: theme.text }]}>Лічильник</Text>

      <Text
        style={[
          styles.counter,
          { color: theme.gray },
          count > 0 && { color: theme.green },
          count > 10 && { color: theme.red },
        ]}
      >
        {count}
      </Text>

      <View style={styles.buttons}>
        <Pressable style={buttonStyle} onPress={decrement}>
          <Text style={styles.buttonText}>−</Text>
        </Pressable>
        <Pressable style={buttonStyle} onPress={reset}>
          <Text style={styles.buttonText}>Скинути</Text>
        </Pressable>
        <Pressable style={buttonStyle} onPress={increment}>
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { padding: 16, borderWidth: 1, borderRadius: 14, alignItems: 'center', gap: 10 },
  heading: { fontSize: 20, fontWeight: '600' },
  counter: { fontSize: 48, fontWeight: 'bold' },
  buttons: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 },
  button: {
    minWidth: 56,
    height: 46,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonPressed: { opacity: 0.6 },
  buttonText: { color: '#ffffff', fontSize: 18, fontWeight: '600' },
});
