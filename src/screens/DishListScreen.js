import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Modal
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import mockData from '../data/mockData';

const DishListScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [vegFilter, setVegFilter] = useState(false);
  const [nonVegFilter, setNonVegFilter] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  const toggleDish = (dish) => {
    setSelectedDishes(prev =>
      prev.some(d => d.id === dish.id)
        ? prev.filter(d => d.id !== dish.id)
        : [...prev, dish]
    );
  };

  const filteredDishes = mockData.filter(dish => {
    const matchSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchVeg = !vegFilter || dish.type === 'VEG';
    const matchNonVeg = !nonVegFilter || dish.type === 'NON-VEG';
    return matchSearch && matchVeg && matchNonVeg;
  });

  const categoryCounts = {
    Starter: { selected: selectedDishes.filter(d => d.mealType === 'STARTER').length, needed: 4 },
    'Main Course': { selected: selectedDishes.filter(d => d.mealType === 'MAIN COURSE').length, needed: 8 },
    Dessert: { selected: selectedDishes.filter(d => d.mealType === 'DESSERT').length, needed: 4 },
    Sides: { selected: selectedDishes.filter(d => d.mealType === 'SIDES').length, needed: 8 },
  };

  const renderDish = ({ item }) => {
    const isSelected = selectedDishes.some(d => d.id === item.id);
    return (
      <View style={styles.dishCard}>
        <Image
          source={{ uri: item.image || 'https://via.placeholder.com/50' }}
          style={styles.dishImage}
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.dishTitle}>{item.name}</Text>
          <Text style={styles.dishDesc}>{item.description.substring(0, 40)}...</Text>
          <TouchableOpacity onPress={() => navigation.navigate('IngredientDetail', { dish: item })}>
            <Text style={styles.ingredientLink}>📄 Ingredient</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={isSelected ? styles.removeBtn : styles.addBtn}
          onPress={() => toggleDish(item)}
        >
          <Text style={styles.btnText}>{isSelected ? 'Remove' : 'Add +'}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const handleContinue = () => {
    if (selectedDishes.length === 0) {
      alert('Please select at least one dish before continuing.');
      return;
    }
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchBar}
        placeholder="Search dish for your party..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      <View style={styles.filterTags}>
        <TouchableOpacity onPress={() => setVegFilter(!vegFilter)} style={styles.filterTag}>
          <Text style={{ color: vegFilter ? 'green' : 'gray' }}>Veg ✅</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setNonVegFilter(!nonVegFilter)} style={styles.filterTag}>
          <Text style={{ color: nonVegFilter ? 'red' : 'gray' }}>Non-Veg ✅</Text>
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryTabs}>
        {Object.entries(categoryCounts).map(([key, value]) => (
          <View key={key} style={styles.categoryTab}>
            <Text style={styles.categoryText}>{key} {value.selected}/{value.needed}</Text>
          </View>
        ))}
        <TouchableOpacity style={styles.viewMoreBtn}>
          <Text style={styles.viewMoreText}>view more</Text>
        </TouchableOpacity>
      </ScrollView>
      <FlatList
        data={filteredDishes}
        renderItem={renderDish}
        keyExtractor={(item) => item.id.toString()}
      />
      <View style={styles.summaryBar}>
        <Text style={styles.summaryText}>Total Dish Selected {selectedDishes.length}</Text>
        <TouchableOpacity style={styles.continueBtn} onPress={handleContinue}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>

      {/* 🧾 Selected Dishes Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>Selected Dishes</Text>
            <ScrollView>
              {selectedDishes.map(dish => (
                <View key={dish.id} style={styles.modalDishItem}>
                  <Text style={styles.modalDishText}>🍽 {dish.name} ({dish.type} / {dish.mealType})</Text>
                </View>
              ))}
            </ScrollView>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setModalVisible(false)}>
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 10 },
  searchBar: { height: 40, borderColor: '#ccc', borderWidth: 1, borderRadius: 10, paddingHorizontal: 10, marginTop: 10 },
  filterTags: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 10 },
  filterTag: { padding: 5, borderRadius: 5 },
  categoryTabs: { flexDirection: 'row', marginBottom: 10 },
  categoryTab: { backgroundColor: '#f0f0f0', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20, marginRight: 10 },
  categoryText: { fontSize: 12, color: '#333' },
  dishCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f9f9f9', padding: 12, marginVertical: 5, borderRadius: 10 },
  dishImage: { width: 50, height: 50, marginRight: 10 },
  dishTitle: { fontWeight: 'bold', fontSize: 16 },
  dishDesc: { color: '#666', fontSize: 13, marginVertical: 3 },
  ingredientLink: { color: '#F57C00', fontWeight: 'bold' },
  addBtn: { backgroundColor: '#C8E6C9', padding: 10, borderRadius: 8 },
  removeBtn: { backgroundColor: '#FFCDD2', padding: 10, borderRadius: 8 },
  btnText: { color: '#000', fontWeight: '600' },
  summaryBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderTopWidth: 1, borderTopColor: '#eee' },
  summaryText: { fontSize: 14 },
  continueBtn: { backgroundColor: '#000', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 5 },
  continueText: { color: '#fff', fontWeight: 'bold' },
  viewMoreBtn: { backgroundColor: '#f0f0f0', padding: 6, borderRadius: 20, marginLeft: 10 },
  viewMoreText: { fontSize: 12, color: '#333' },

  // Modal styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContainer: { backgroundColor: '#fff', padding: 20, borderRadius: 10, width: '90%', maxHeight: '80%' },
  modalDishItem: { paddingVertical: 6 },
  modalDishText: { fontSize: 14 },
  closeBtn: { backgroundColor: '#333', padding: 10, borderRadius: 6, marginTop: 20, alignItems: 'center' }
});

export default DishListScreen;
