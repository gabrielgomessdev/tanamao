import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Heart } from 'lucide-react-native';

interface ServiceCardProps {
  nome: string;
  ramo: string;
  preco_base?: number | null;
  orcamento?: boolean;
  imagem?: string | null;
  isFavorite?: boolean;
  onFavorite?: () => void;
  onPress?: () => void;
}

export default function ServiceCard({
  nome,
  ramo,
  preco_base,
  orcamento,
  imagem,
  isFavorite,
  onFavorite,
  onPress,
}: ServiceCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.imagemContainer}>
        {imagem ? (
          <Image source={{ uri: imagem }} style={styles.imagem} />
        ) : (
          <View style={styles.imagemPlaceholder}>
            <Ionicons name="construct-outline" size={28} color="#9CA3AF" />
          </View>
        )}
      </View>

      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={onFavorite}
        activeOpacity={0.7}
      >
        <Heart 
          size={22} 
          color={isFavorite ? "#e53935" : "#1F232E"} 
          fill={isFavorite ? "#e53935" : "none"} 
          strokeWidth={2}
        />
      </TouchableOpacity>

      <View style={styles.info}>
        <Text style={styles.nome}>{nome}</Text>
        <Text style={styles.ramo} numberOfLines={1}>{ramo}</Text>
        <Text style={styles.preco}>
          {orcamento ? 'Sob orçamento' : preco_base ? `R$ ${preco_base.toFixed(2).replace('.', ',')}` : '-'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 160,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    overflow: 'hidden',
    marginRight: 12,
  },
  imagemContainer: {
    width: '100%',
    height: 110,
  },
  imagem: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imagemPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F4F6F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    padding: 6,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  info: {
    padding: 12,
    gap: 2,
  },
  nome: {
    fontSize: 13,
    color: '#1D1D1D',
    fontFamily: 'Poppins_600SemiBold',
  },
  ramo: {
    fontSize: 11,
    color: '#5B6470',
    fontFamily: 'Poppins_400Regular',
  },
  preco: {
    fontSize: 12,
    color: '#1976D2',
    fontFamily: 'Poppins_600SemiBold',
    marginTop: 4,
  },
});