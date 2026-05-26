import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ServiceCardProps {
  title: string;
  entrepreneur: string;
  onPress?: () => void;
}

export default function ServiceCard({
  title,
  entrepreneur,
  onPress,
}: ServiceCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      disabled={!onPress}
      onPress={onPress}
      style={styles.container}
    >
      <View style={styles.imagePlaceholder} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <View style={styles.ownerRow}>
          <View style={styles.ownerDot} />
          <Text style={styles.ownerText} numberOfLines={1}>
            {entrepreneur}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 140,
    height: 170,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  imagePlaceholder: {
    height: 105,
    backgroundColor: '#D9D9D9',
  },
  info: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 10,
    justifyContent: 'space-between',
  },
  title: {
    color: '#1F232E',
    fontFamily: 'Poppins_500Medium',
    fontSize: 12,
    lineHeight: 16,
  },
  ownerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ownerDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E5E5E5',
    marginRight: 5,
  },
  ownerText: {
    flex: 1,
    color: '#525866',
    fontFamily: 'Poppins_400Regular',
    fontSize: 8,
    lineHeight: 11,
  },
});
