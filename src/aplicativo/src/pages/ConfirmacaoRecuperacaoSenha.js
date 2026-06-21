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
import ReturnScreen from '../components/ui/ReturnScreen';

export default function ConfirmacaoRecuperacaoSenha() {
  const navigation = useNavigation();
  const route = useRoute();
  const hiddenInputRef = useRef(null);

  const [codigo, setCodigo] = useState('');
  const [resendCooldown, setResendCooldown] = useState(30);
  const [loading, setLoading] = useState(false);

  const email = route.params?.email;

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setTimeout(() => setResendCooldown((p) => p - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCooldown]);

  const handleCodigoChange = (text) => setCodigo(text.replace(/\D/g, '').slice(0, 6));

  const handleConfirmar = async () => {
    if (!email) {
      Alert.alert('Erro', 'E-mail não informado.');
      return;
    }
    if (!codigo.trim() || codigo.length !== 6) {
      Alert.alert('Atenção', 'Digite os 6 dígitos do código.');
      return;
    }

    navigation.navigate('RedefinirSenha', { email, codigo });
  };

  const handleReenviar = () => {
    if (resendCooldown > 0) return;
    setCodigo('');
    setResendCooldown(30);
  };

  const openKeyboard = () => hiddenInputRef.current?.focus();

  return (
    <ReturnScreen>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
        <View style={styles.wrapper}>
          <View>
            <Text style={styles.title}>Código de{"\n"}recuperação</Text>
            <Text style={styles.subtitle}>Digite o código de 6 dígitos enviado para: <Text style={styles.email}>{email}</Text></Text>

            <TouchableOpacity activeOpacity={1} onPress={openKeyboard} style={styles.codeRow}>
              {Array.from({ length: 6 }, (_, i) => (
                <View key={i} style={styles.codeBox}><Text style={styles.codeDigit}>{codigo[i] ?? ''}</Text></View>
              ))}
            </TouchableOpacity>

            <TextInput ref={hiddenInputRef} value={codigo} onChangeText={handleCodigoChange} keyboardType="numeric" maxLength={6} style={styles.hiddenInput} caretHidden />
          </View>

          <View>
            <TouchableOpacity style={[styles.button, loading && styles.buttonDisabled]} onPress={handleConfirmar} disabled={loading}>
              <Text style={styles.buttonText}>{loading ? '...' : 'Confirmar'}</Text>
            </TouchableOpacity>

            <Text style={styles.resendText}>
              Não recebeu o código? {resendCooldown > 0 ? <Text style={styles.resendCountdown}>Reenviar em {resendCooldown}s</Text> : <Text style={styles.resendLink} onPress={handleReenviar}>Reenviar</Text>}
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </ReturnScreen>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1 },
  wrapper: { flex: 1, justifyContent: 'space-between', paddingTop: 44, paddingBottom: 28 },
  title: { fontSize: 36, lineHeight: 42, color: '#1D1D1D', marginBottom: 20, fontFamily: 'Poppins_700Bold' },
  subtitle: { fontSize: 14, lineHeight: 24, color: 'rgba(29,29,29,0.8)', marginBottom: 28 },
  email: { color: '#006FCB' },
  codeRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  codeBox: { flex: 1, maxWidth: 56, height: 62, borderRadius: 12, borderWidth: 1.5, borderColor: '#888888', backgroundColor: '#EAEAEA', alignItems: 'center', justifyContent: 'center' },
  codeDigit: { fontSize: 24, color: '#1D1D1D' },
  hiddenInput: { position: 'absolute', opacity: 0, width: 1, height: 1 },
  button: { width: '100%', backgroundColor: '#006FCB', borderRadius: 8, paddingVertical: 14, alignItems: 'center', marginBottom: 18 },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: '#FFFFFF', fontSize: 16 },
  resendText: { textAlign: 'center', color: '#1D1D1D', fontSize: 14 },
  resendCountdown: { color: '#1D1D1D' },
  resendLink: { color: '#006FCB' },
});
