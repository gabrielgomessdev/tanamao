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
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import ReturnScreen from '../../components/ui/ReturnScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ConfirmacaoCadastroCliente() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const hiddenInputRef = useRef<TextInput | null>(null);
  const [codigo, setCodigo] = useState('');
  const [resendCooldown, setResendCooldown] = useState(30);
  const [nextResendCooldown, setNextResendCooldown] = useState(60);

  const email = route.params?.email ?? 'email@teste.com';
  const usuario = route.params?.usuario ?? { tipo: 'cliente' };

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
    if (!codigo.trim()) {
      Alert.alert('Código obrigatório', 'Digite o código de confirmação.');
      return;
    }

    await AsyncStorage.setItem('@usuario', JSON.stringify(usuario));
    navigation.replace('Tabs');
  };
  const handleReenviar = () => {
    if (resendCooldown > 0) {
      return;
    }

    setCodigo('');
    setResendCooldown(nextResendCooldown);
    setNextResendCooldown(prev => prev + 30);
  };

  const openKeyboard = () => {
    hiddenInputRef.current?.focus();
  };

  return (
    <ReturnScreen backRoute="CadastroCliente">
      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.wrapper}>
          <View>
            <Text style={styles.title}>Código de{'\n'}verificação</Text>
            <Text style={styles.subtitle}>
              Digite o código de 6 dígitos enviado para o seu e-mail:{' '}
              <Text style={styles.email}>{email}</Text>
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
            <TouchableOpacity style={styles.button} onPress={handleConfirmar}>
              <Text style={styles.buttonText}>Verificar</Text>
            </TouchableOpacity>

            <Text style={styles.resendText}>
              Não recebeu o código?{' '}
              {resendCooldown > 0 ? (
                <Text style={styles.resendCountdown}>Reenviar em {resendCooldown}s</Text>
              ) : (
                <Text style={styles.resendLink} onPress={handleReenviar}>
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
});
