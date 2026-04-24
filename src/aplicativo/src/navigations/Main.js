import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MenuInferior from '../components/Menu';

const Stack = createNativeStackNavigator();

const Main = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
     
      <Stack.Screen 
        name="Tabs" 
        component={MenuInferior} 
      />

    </Stack.Navigator>
  );
};

export default Main;