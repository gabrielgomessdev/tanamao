import React from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BriefcaseBusiness, User } from 'lucide-react-native';

import CardTipoConta from '../components/registro/CardTipoConta';
import ReturnScreen from '../components/ui/ReturnScreen';

export default function Registro() {
  const navigation = useNavigation<any>();

  return (
    <ReturnScreen backRoute="Login">
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Cadastre-se</Text>
          <Text style={styles.subtitle}>
            Escolha o tipo de conta ideal para voce.
          </Text>

          <CardTipoConta
            icon={<User color="#EF9E32" size={26} />}
            title="Eu sou Cliente"
            description="Encontre os melhores profissionais para seus projetos residenciais ou empresariais."
            backgroundColor="#006FCB"
            onPress={() => navigation.navigate('CadastroCliente')}
            buttonText="Quero contratar um servico"
          />

          <View style={styles.separator}>
            <View style={styles.separatorLine} />
            <Text style={styles.separatorText}>OU</Text>
            <View style={styles.separatorLine} />
          </View>

          <CardTipoConta
            icon={<BriefcaseBusiness color="#EF9E32" size={26} />}
            title="Eu sou Empreendedor"
            description="Aumente sua visibilidade, gerencie orcamentos e conquiste novos clientes diariamente."
            backgroundColor="#0A3A6B"
            onPress={() => Alert.alert('Conta Empreendedora selecionada')}
            buttonText="Quero oferecer meus servicos"
          />
        </View>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.loginText}>
            Ja tem conta? <Text style={styles.loginLink}>Entrar</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ReturnScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#1D1D1D',
    marginBottom: 8,
    fontFamily: 'Poppins_700Bold',
  },
  subtitle: {
    fontSize: 14,
    color: '#1D1D1D',
    opacity: 0.7,
    marginBottom: 24,
    fontFamily: 'Poppins_400Regular',
  },
  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: 16,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#d9dbe1',
  },
  separatorText: {
    marginHorizontal: 12,
    color: '#5b6470',
    fontFamily: 'Poppins_700Bold',
  },
  loginButton: {
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 8,
  },
  loginText: {
    textAlign: 'center',
    color: '#5b6470',
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
  },
  loginLink: {
    color: '#006FCB',
    fontFamily: 'Poppins_700Bold',
  },
});
