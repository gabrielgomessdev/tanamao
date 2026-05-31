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
          <Text style={styles.title}>O que deseja{'\n'}fazer?</Text>
          <Text style={styles.subtitle}>
            Escolha se deseja cadastrar ou editar um serviço/produto.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cadastrar</Text>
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
                  Cadastre um novo serviço que você oferece.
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
                  Cadastre um novo produto para venda.
                </Text>
              </View>
              <Ionicons name="chevron-forward-outline" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Editar</Text>
          <View style={styles.options}>
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('SelecionarServico')}
              activeOpacity={0.8}
            >
              <View style={styles.cardIcon}>
                <Ionicons name="create-outline" size={32} color="#10B981" />
              </View>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>Editar Serviço</Text>
                <Text style={styles.cardDescription}>
                  Atualize informações de seus serviços.
                </Text>
              </View>
              <Ionicons name="chevron-forward-outline" size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('SelecionarProduto')}
              activeOpacity={0.8}
            >
              <View style={styles.cardIcon}>
                <Ionicons name="create-outline" size={32} color="#10B981" />
              </View>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>Editar Produto</Text>
                <Text style={styles.cardDescription}>
                  Atualize informações de seus produtos.
                </Text>
              </View>
              <Ionicons name="chevron-forward-outline" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ReturnScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingTop: 28,
    paddingBottom: 20,
  },
  header: {
    marginBottom: 32,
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
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1D1D1D',
    marginBottom: 12,
    fontFamily: 'Poppins_700Bold',
  },
  options: {
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    gap: 12,
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EBF3FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    fontSize: 15,
    color: '#1D1D1D',
    fontFamily: 'Poppins_700Bold',
  },
  cardDescription: {
    fontSize: 12,
    color: '#5B6470',
    lineHeight: 18,
    fontFamily: 'Poppins_400Regular',
  },
});