import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import React from 'react';

interface CategoryProps {
  icon: React.ReactNode;
  title: string;
  onPress?: () => void;
}

interface LargeCategoryProps {
  icon: React.ReactNode;
  title: string;
  onPress?: () => void;
}

export function TinyCategory({ icon, title, onPress }: CategoryProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.85}
      disabled={!onPress}
      onPress={onPress}
    >
      <View style={styles.categoryCard}>{icon}</View>
      <Text style={styles.categoryText}>{title}</Text>
    </TouchableOpacity>
  );
}

export function LargeCategory({ icon, title, onPress }: LargeCategoryProps) {
  return (
    <TouchableOpacity
      style={styles.largeContainer}
      activeOpacity={0.85}
      disabled={!onPress}
      onPress={onPress}
    >
      <View style={styles.largeIconWrap}>{icon}</View>
      <Text style={styles.largeCategoryText} numberOfLines={2}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 70,
  },
  categoryCard: {
    width: 60,
    height: 60,
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  categoryText: {
    width: '100%',
    marginTop: 6,
    fontSize: 11,
    lineHeight: 14,
    textAlign: 'center',
    color: '#404040',
    fontFamily: 'Poppins_400Regular',
  },
  largeContainer: {
    minHeight: 84,
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 14,
    justifyContent: 'center',
  },
  largeIconWrap: {
    marginBottom: 10,
  },
  largeCategoryText: {
    fontSize: 13,
    lineHeight: 18,
    color: '#404040',
    fontFamily: 'Poppins_400Regular',
  },
});
