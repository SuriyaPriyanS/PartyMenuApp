import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { useRoute } from '@react-navigation/native';

const IngredientDetailScreen = () => {
  const route = useRoute();
  const { dish } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Ingredient list</Text>
      <Text style={styles.dishName}>{dish.name}</Text>
      <Text style={styles.desc}>{dish.description.repeat(2).substring(0, 100)}...</Text>
      <Image
        style={styles.image}
        source={{ uri: dish.image  }}
        resizeMode="contain"
        onError={(e) => console.log('Image failed to load', e.nativeEvent.error)}
      />
      <Text style={styles.sectionTitle}>Ingredients</Text>
      <Text style={styles.subTitle}>For 2 people</Text>
      {(dish.ingredients || []).map((item, index) => (
        <View key={index} style={styles.ingredientRow}>
          <Text style={styles.ingredientName}>{item.name || 'Unknown'}</Text>
          <Text style={styles.ingredientQty}>{item.quantity || 'N/A'}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  heading: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
  dishName: { fontSize: 16, fontWeight: 'bold', marginVertical: 4 },
  desc: { color: '#444', marginBottom: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginTop: 20 },
  subTitle: { color: '#888', marginBottom: 10 },
  image: { width: '100%', height: 150, marginBottom: 10 },
  ingredientRow: {
    flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#eee',
  },
  ingredientName: { fontSize: 14 },
  ingredientQty: { fontSize: 14, color: '#555' },
});

export default IngredientDetailScreen;