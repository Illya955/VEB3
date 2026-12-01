// Воробей Ілля, група IT-31
import { StatusBar } from 'expo-status-bar';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Мій перший мобільний застосунок</Text>

      <Image source={require('./assets/phone.png')} style={styles.image} />

      <View style={styles.card}>
        <Text style={styles.name}>Воробей Ілля</Text>
        <Text style={styles.group}>Група IT-31</Text>
        <Text style={styles.description}>
          Навчальний застосунок, створений за допомогою React Native та Expo.
        </Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        onPress={() => Alert.alert('Вітаю!', 'Ви створили свій перший застосунок!')}
      >
        <Text style={styles.buttonText}>Привітатися</Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [styles.button, styles.secondButton, pressed && styles.pressed]}
        onPress={() =>
          Alert.alert(
            'Про застосунок',
            'Мій перший проєкт на React Native: показує інформацію про студента, зображення та кнопки з повідомленнями.'
          )
        }
      >
        <Text style={styles.buttonText}>Про застосунок</Text>
      </Pressable>

      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2ff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#243b80',
    marginBottom: 20,
  },
  image: { width: 160, height: 160, borderRadius: 24, marginBottom: 20 },
  card: { alignItems: 'center', marginBottom: 20 },
  name: { fontSize: 20, fontWeight: '600', color: '#1d2433', marginBottom: 6 },
  group: { fontSize: 18, color: '#0f766e', marginBottom: 10 },
  description: { fontSize: 16, textAlign: 'center', color: '#4b5563' },
  button: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#3157c9',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  secondButton: { backgroundColor: '#0f766e' },
  pressed: { opacity: 0.7 },
  buttonText: { color: '#ffffff', fontSize: 17, fontWeight: '600' },
});
