// Воробей Ілля, група IT-31
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Counter from './components/Counter';
import ProductCard from './components/ProductCard';
import Timer from './components/Timer';
import { useTheme } from './theme';

const products = [
  { id: 1, title: 'Навушники', price: '1 500 грн', image: require('./assets/headphones.png') },
  { id: 2, title: 'Смартгодинник', price: '2 300 грн', image: require('./assets/watch.png') },
  { id: 3, title: 'Колонка', price: '950 грн', image: require('./assets/speaker.png') },
];

export default function App() {
  const theme = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={[styles.title, { color: theme.text }]}>Мій застосунок</Text>
        <Text style={[styles.author, { color: theme.gray }]}>Воробей Ілля, IT-31</Text>

        <Counter />
        <Timer />

        <View style={styles.products}>
          {products.map(({ id, ...product }) => (
            <ProductCard key={id} {...product} />
          ))}
        </View>
      </ScrollView>
      <StatusBar style={theme.isDark ? 'light' : 'dark'} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  container: { flexGrow: 1, padding: 16, paddingTop: 56, gap: 20 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  author: { fontSize: 16, textAlign: 'center', marginTop: -12 },
  products: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: 12,
  },
});
