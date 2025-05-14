import { Button, CollectionCard, ProductCard } from '@repo/mobile-ui';
import { collections, trendingProducts } from '@repo/shared-data';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Next Forge</Text>
          <Text style={styles.subtitle}>Fashion Marketplace</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Collection</Text>
          <Text style={styles.sectionDescription}>
            Explore our curated collections for every style and occasion
          </Text>

          <View style={styles.collectionsGrid}>
            {collections.map((collection) => (
              <CollectionCard
                key={collection.id}
                collection={collection}
                onPress={() => console.log(`Navigate to ${collection.href}`)}
                style={styles.collectionCard}
              />
            ))}
          </View>

          <Button
            title="Explore All Collections"
            onPress={() => console.log('Navigate to all collections')}
            style={styles.exploreButton}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trending Now</Text>
          <Text style={styles.sectionDescription}>
            Discover the most popular items in our marketplace
          </Text>

          <View style={styles.productsGrid}>
            {trendingProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onPress={() => console.log(`Navigate to product ${product.id}`)}
                style={styles.productCard}
              />
            ))}
          </View>

          <Button
            title="Shop All Trending"
            onPress={() => console.log('Navigate to trending products')}
            style={styles.exploreButton}
          />
        </View>

        <StatusBar style="auto" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
  },
  section: {
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  collectionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  collectionCard: {
    width: '48%',
    marginBottom: 16,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productCard: {
    width: '48%',
    marginBottom: 16,
  },
  exploreButton: {
    marginTop: 20,
    alignSelf: 'center',
  },
});
