import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Heart } from 'lucide-react-native';

interface ServiceCardProps {
  nome?: string;
  ramo?: string;
  preco_base?: number | null;
  orcamento?: boolean;
  imagem?: string | null;
  isFavorite?: boolean;
  onFavorite?: () => void;
  onPress?: () => void;
  isProduto?: boolean;
  title?: string;
  entrepreneur?: string;
  imageUri?: string;
}

export default function ServiceCard({
  nome,
  ramo,
  preco_base,
  orcamento,
  imagem,
  isFavorite = false,
  onFavorite,
  onPress,
  isProduto = false,
  title,
  entrepreneur,
  imageUri,
}: ServiceCardProps) {
  const displayNome = nome || title || '';
  const displayRamo = ramo || entrepreneur || '';
  const displayImagem = imagem || imageUri || null;
  const isCompact = Boolean(title || entrepreneur) && !nome && !ramo;

  return (
    <TouchableOpacity
      style={isCompact ? styles.compactCard : styles.card}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={isCompact ? styles.compactImageContainer : styles.imagemContainer}>
        {displayImagem ? (
          <Image source={{ uri: displayImagem }} style={styles.imagem} />
        ) : (
          <View style={isCompact ? styles.compactPlaceholder : styles.imagemPlaceholder}>
            {!isCompact && (
              <Ionicons
                name={isProduto ? 'pricetag-outline' : 'construct-outline'}
                size={28}
                color="#9CA3AF"
              />
            )}
          </View>
        )}
      </View>

      {!isCompact && onFavorite ? (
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
      ) : null}

      <View style={isCompact ? styles.compactInfo : styles.info}>
        <Text style={isCompact ? styles.compactNome : styles.nome} numberOfLines={1}>
          {displayNome}
        </Text>

        {isCompact ? (
          <View style={styles.compactOwnerRow}>
            <View style={styles.compactOwnerDot} />
            <Text style={styles.compactOwnerText} numberOfLines={1}>
              {displayRamo}
            </Text>
          </View>
        ) : (
          <>
            <Text style={styles.ramo} numberOfLines={1}>
              {displayRamo}
            </Text>
            <Text style={styles.preco}>
              {orcamento
                ? 'Sob orcamento'
                : preco_base
                  ? `R$ ${preco_base.toFixed(2).replace('.', ',')}`
                  : '-'}
            </Text>
          </>
        )}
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
  compactCard: {
    width: 140,
    height: 170,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    marginRight: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  imagemContainer: {
    width: '100%',
    height: 110,
  },
  compactImageContainer: {
    width: '100%',
    height: 105,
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
  compactPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#D9D9D9',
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
  compactInfo: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 10,
    justifyContent: 'space-between',
  },
  nome: {
    fontSize: 13,
    color: '#1D1D1D',
    fontFamily: 'Poppins_600SemiBold',
  },
  compactNome: {
    color: '#1F232E',
    fontFamily: 'Poppins_500Medium',
    fontSize: 12,
    lineHeight: 16,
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
  compactOwnerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  compactOwnerDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E5E5E5',
    marginRight: 5,
  },
  compactOwnerText: {
    flex: 1,
    color: '#525866',
    fontFamily: 'Poppins_400Regular',
    fontSize: 8,
    lineHeight: 11,
  },
});
