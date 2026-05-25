import { View, Text, TouchableOpacity, StyleSheet, TouchableWithoutFeedback, Keyboard } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native/icons';

interface ReturnScreenProps {
  backRoute?: string;
  onBack?: () => void;
  children: React.ReactNode;
}

export default function ReturnScreen({
  backRoute,
  onBack,
  children,
}: ReturnScreenProps) {
  const navigation = useNavigation<any>();

  const handleBack = () => {
  if (onBack) {
    onBack();
    return;
  }

  if (backRoute) {
    navigation.navigate(backRoute);
    return;
  }

  navigation.goBack();
};

  return (
  <View style={styles.screen}>
    <TouchableOpacity
      onPress={handleBack}
      style={styles.cardButton}
    >
      <ChevronLeft color="#006FCB" size={26} />
      <Text style={{ color: '#006FCB', fontWeight: '700', fontFamily: 'Poppins_700Bold' }}>Voltar</Text>
    </TouchableOpacity>
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>{children}</View>
    </TouchableWithoutFeedback>
  </View>
);
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f4f8',
    paddingTop: 64,
    paddingHorizontal: 28,
  },
  container: {
    flex: 1,
  },
  cardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  },
});
