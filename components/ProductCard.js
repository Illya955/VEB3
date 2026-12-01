// Воробей Ілля, група IT-31
import { useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, useWindowDimensions } from 'react-native';
import { useTheme } from '../theme';

export default function ProductCard({ title, price, image }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const { width } = useWindowDimensions();
  const isWideScreen = width >= 600;
  const theme = useTheme();

  const toggleFavorite = () => {
    setIsFavorite((prev) => !prev);
  };

  const showInfo = () => {
    Alert.alert(
      title,
      `Ціна: ${price}\nСтатус: ${isFavorite ? 'в обраному' : 'не в обраному'}`
    );
  };

  return (
    <Pressable
      style={[
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border },
        { width: isWideScreen ? '48%' : '100%' },
      ]}
      onLongPress={showInfo}
    >
      <Image source={image} style={styles.image} />
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <Text style={[styles.price, { color: theme.green }]}>{price}</Text>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          isFavorite && styles.buttonFavorite,
          pressed && styles.buttonPressed,
        ]}
        onPress={toggleFavorite}
        onLongPress={showInfo}
      >
        <Text style={styles.buttonText}>
          {isFavorite ? 'Видалити з обраного' : 'Додати в обране'}
        </Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderWidth: 1,
    borderRadius: 14,
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  image: { width: 120, height: 120, borderRadius: 12 },
  title: { fontSize: 18, fontWeight: '600' },
  price: { fontSize: 16, fontWeight: 'bold' },
  button: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10, backgroundColor: '#2563eb' },
  buttonFavorite: { backgroundColor: '#be123c' },
  buttonPressed: { opacity: 0.6 },
  buttonText: { color: '#ffffff', fontSize: 15, fontWeight: '600' },
});
