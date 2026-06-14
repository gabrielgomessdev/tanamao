import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ReturnScreen from '../../components/ui/ReturnScreen';
import {
  reenviarCodigoPrestador,
  validarRegistro,
} from '../../services/prestadorService';

export default function ConfirmacaoCadastroPrestador() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const hiddenInputRef = useRef<TextInput | null>(null);

  const [codigo, setCodigo] = useState('');
  const [resendCooldown, setResendCooldown] = useState(30);
  const [nextResendCooldown, setNextResendCooldown] = useState(60);
  const [carregando, setCarregando] = useState(false);

  const email = route.params?.email;

  useEffect(() => {
    if (resendCooldown <= 0) {
      return;
    }

    const timeout = setTimeout(() => {
      setResendCooldown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [resendCooldown]);

  const handleCodigoChange = (text: string) => {
    setCodigo(text.replace(/\D/g, '').slice(0, 6));
  };

  const handleConfirmar = async () => {
    if (!email) {
      Alert.alert(
        'Erro',
        'E-mail nao encontrado. Volte para o cadastro e tente novamente.'
      );
      return;
    }

    if (!codigo.trim()) {
      Alert.alert('Codigo obrigatorio', 'Digite o codigo de confirmacao.');
      return;
    }

    if (codigo.length !== 6) {
      Alert.alert('Codigo invalido', 'Digite os 6 digitos do codigo.');
      return;
    }

    try {
      setCarregando(true);

      const resultado = await validarRegistro(email, codigo);

      if (!resultado.sucesso) {
        Alert.alert('Codigo invalido', resultado.erro);
        return;
      }

      await AsyncStorage.setItem('@usuario', JSON.stringify(resultado.usuario));

      Alert.alert('Sucesso', 'E-mail confirmado com sucesso!');

      navigation.replace('Tabs');
    } catch (error) {
      Alert.alert('Erro', 'Nao foi possivel validar o codigo.');
    } finally {
      setCarregando(false);
    }
  };

  const handleReenviar = async () => {
    if (resendCooldown > 0 || carregando) {
      return;
    }

    if (!email) {
      Alert.alert(
        'Erro',
        'E-mail nao encontrado. Volte para o cadastro e tente novamente.'
      );
      return;
    }

    try {
      setCarregando(true);

      const resultado = await reenviarCodigoPrestador(email);

      if (!resultado.sucesso) {
        Alert.alert('Erro', resultado.erro);
        return;
      }

      setCodigo('');
      setResendCooldown(nextResendCooldown);
      setNextResendCooldown(60);

      Alert.alert(
        'Codigo reenviado',
        'Enviamos um novo codigo de confirmacao. Ele expira em 10 minutos.'
      );
    } catch (error) {
      Alert.alert('Erro', 'Nao foi possivel reenviar o codigo.');
    } finally {
      setCarregando(false);
    }
  };

  const openKeyboard = () => {
    hiddenInputRef.current?.focus();
  };

  return (
    <ReturnScreen>
      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.wrapper}>
          <View>
            <Text style={styles.title}>Codigo de{'\n'}verificacao</Text>

            <Text style={styles.subtitle}>
              Digite o codigo de 6 digitos enviado para o seu e-mail:{' '}
              <Text style={styles.email}>{email}</Text>
            </Text>

            <Text style={styles.expirationHint}>
              O codigo expira em 10 minutos.
            </Text>

            <TouchableOpacity
              activeOpacity={1}
              onPress={openKeyboard}
              style={styles.codeRow}
            >
              {Array.from({ length: 6 }, (_, index) => (
                <View key={index} style={styles.codeBox}>
                  <Text style={styles.codeDigit}>{codigo[index] ?? ''}</Text>
                </View>
              ))}
            </TouchableOpacity>

            <TextInput
              ref={hiddenInputRef}
              value={codigo}
              onChangeText={handleCodigoChange}
              keyboardType="numeric"
              maxLength={6}
              style={styles.hiddenInput}
              caretHidden
            />
          </View>

          <View>
            <TouchableOpacity
              style={[styles.button, carregando && styles.buttonDisabled]}
              onPress={handleConfirmar}
              disabled={carregando}
            >
              {carregando ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Verificar</Text>
              )}
            </TouchableOpacity>

            <Text style={styles.resendText}>
              Nao recebeu o codigo?{' '}
              {resendCooldown > 0 ? (
                <Text style={styles.resendCountdown}>
                  Reenviar em {resendCooldown}s
                </Text>
              ) : (
                <Text
                  style={[
                    styles.resendLink,
                    carregando && styles.resendLinkDisabled,
                  ]}
                  onPress={carregando ? undefined : handleReenviar}
                >
                  Reenviar
                </Text>
              )}
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </ReturnScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  wrapper: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: 44,
    paddingBottom: 28,
  },
  title: {
    fontSize: 36,
    lineHeight: 42,
    color: '#1D1D1D',
    marginBottom: 20,
    fontFamily: 'Poppins_700Bold',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 24,
    color: 'rgba(29,29,29,0.8)',
    marginBottom: 8,
    fontFamily: 'Poppins_400Regular',
  },
  expirationHint: {
    fontSize: 13,
    lineHeight: 20,
    color: '#5B6470',
    marginBottom: 28,
    fontFamily: 'Poppins_400Regular',
  },
  email: {
    color: '#006FCB',
    fontFamily: 'Poppins_600SemiBold',
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  codeBox: {
    flex: 1,
    maxWidth: 56,
    height: 62,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#888888',
    backgroundColor: '#EAEAEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  codeDigit: {
    fontSize: 24,
    color: '#1D1D1D',
    fontFamily: 'Poppins_700Bold',
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  button: {
    width: '100%',
    backgroundColor: '#006FCB',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
  resendText: {
    textAlign: 'center',
    color: '#1D1D1D',
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
  },
  resendCountdown: {
    color: '#1D1D1D',
    fontFamily: 'Poppins_400Regular',
  },
  resendLink: {
    color: '#006FCB',
    fontFamily: 'Poppins_600SemiBold',
  },
  resendLinkDisabled: {
    opacity: 0.5,
  },
});
