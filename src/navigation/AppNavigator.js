import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import DishListScreen from '../screens/DishListScreen';
import IngredientDetailScreen from '../screens/IngredientDetailScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
      <Stack.Navigator initialRouteName="DishList">
        <Stack.Screen name="DishList" component={DishListScreen} options={{ title: 'Party Menu' }} />
        <Stack.Screen name="IngredientDetail" component={IngredientDetailScreen} options={{ title: 'Ingredients' }} />
      </Stack.Navigator>
  );
}
