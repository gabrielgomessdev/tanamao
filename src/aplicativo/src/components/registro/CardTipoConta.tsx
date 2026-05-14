import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

interface CardTipoContaProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  backgroundColor?: string;
  buttonText: string;
  onPress: () => void;
}

export default function CardTipoConta({
  icon,
  title,
  description,
  onPress,
  buttonText,
  backgroundColor,
}: CardTipoContaProps) {

  return (
    <View style={[styles.card, backgroundColor && { backgroundColor }]}>
      <View style={{ gap: 8}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
          }}
        >
          {icon}
          <Text style={styles.cardTitle}>{title}</Text>
        </View>

        <Text style={styles.cardDescription}>{description}</Text>
      </View>

      <TouchableOpacity onPress={onPress} style={styles.cardButton}>
        <Text style={styles.cardText}>{buttonText}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
    card: {
      backgroundColor: '#006FCB',
      flexDirection: 'column',
      justifyContent: 'space-between',
      width: '100%',
      maxWidth: 370,
      minHeight: 220,
      borderRadius: 20,
      padding: 24,
      shadowColor: '#000',
      shadowOpacity: 0.08,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 12,
    },
    cardTitle: {
      fontSize: 22,
      fontWeight: '700',
      color: '#fff',
      fontFamily: 'Poppins_700Bold',
    },
    icon: {
      width: 24,
      height: 24,
      marginRight: 8,
      color: '#EF9E32',
    },
    cardDescription: {
      fontSize: 14,
      opacity: 0.7,
      color: '#fff',
      fontFamily: 'Poppins_400Regular',
    },
    cardButton:{
        width: '100%',
        backgroundColor:'#fff',
        borderRadius: 8,
        padding:12
    },
    cardText:{
      textAlign: 'center',      color: '#006FCB', 
      fontFamily: 'Poppins_700Bold',
    }
  });
