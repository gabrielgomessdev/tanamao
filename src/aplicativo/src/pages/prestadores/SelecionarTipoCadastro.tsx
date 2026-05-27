import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import ReturnScreen from '../../components/ui/ReturnScreen';

export default function SelecionarTipoCadastro() {
  const navigation = useNavigation<any>();

  return (
    <ReturnScreen onBack={() => navigation.goBack()}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>O que deseja{'\n'}cadastrar?</Text>
          <Text style={styles.subtitle}>
            Escolha o tipo de cadastro que deseja realizar.
          </Text>
        </View>

        <View style={styles.options}>
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('CadastroServico')}
            activeOpacity={0.8}
          >
            <View style={styles.cardIcon}>
              <Ionicons name="construct-outline" size={32} color="#1976D2" />
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>Serviço</Text>
              <Text style={styles.cardDescription}>
                Cadastre um serviço que você oferece, como limpeza, elétrica, aulas e muito mais.
              </Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('CadastroProduto')}
            activeOpacity={0.8}
          >
            <View style={styles.cardIcon}>
              <Ionicons name="cube-outline" size={32} color="#1976D2" />
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>Produto</Text>
              <Text style={styles.cardDescription}>
                Cadastre um produto físico disponível para venda no marketplace.
              </Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>
      </View>
    </ReturnScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingTop: 28,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#1D1D1D',
    marginBottom: 8,
    fontFamily: 'Poppins_700Bold',
    lineHeight: 42,
  },
  subtitle: {
    fontSize: 14,
    color: '#1D1D1D',
    opacity: 0.7,
    fontFamily: 'Poppins_400Regular',
  },
  options: {
    gap: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    gap: 16,
  },
  cardIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#EBF3FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    fontSize: 16,
    color: '#1D1D1D',
    fontFamily: 'Poppins_700Bold',
  },
  cardDescription: {
    fontSize: 13,
    color: '#5B6470',
    lineHeight: 20,
    fontFamily: 'Poppins_400Regular',
  },
});