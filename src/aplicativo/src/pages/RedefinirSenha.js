import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { redefinirSenhaComCodigo } from '../services/recuperarSenhaService';
import FormInput from '../components/ui/FormInput';

export default function RedefinirSenha({ route, navigation }) {
  const { email, codigo } = route.params || {};
  const [novaSenha, setNovaSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [loading, setLoading] = useState(false);

  const validarSenhaRegras = (senha) => {
    const temMaiuscula = /[A-Z]/.test(senha);
    const temMinuscula = /[a-z]/.test(senha);
    const temNumero = /[0-9]/.test(senha);
    const temEspecial = /[^A-Za-z0-9]/.test(senha);
    const temTamanho = senha.length >= 8;

    return { temMaiuscula, temMinuscula, temNumero, temEspecial, temTamanho };
  };

  const handleRedefinir = async () => {
    if (!novaSenha.trim() || !confirmarSenha.trim()) {
      Alert.alert('Atenção', 'Preencha a nova senha e a confirmação.');
      return;
    }
    if (novaSenha !== confirmarSenha) {
      Alert.alert('Atenção', 'As senhas não coincidem.');
      return;
    }

    const regras = validarSenhaRegras(novaSenha);
    if (!regras.temMaiuscula || !regras.temMinuscula || !regras.temNumero || !regras.temEspecial || !regras.temTamanho) {
      Alert.alert('Senha inválida', 'A senha deve conter pelo menos: 1 letra maiúscula, 1 letra minúscula, 1 número, 1 caracter especial e no mínimo 8 caracteres.');
      return;
    }

    try {
      setLoading(true);
      const resultado = await redefinirSenhaComCodigo(email, codigo, novaSenha);
      if (!resultado.sucesso) {
        Alert.alert('Erro', resultado.erro);
        return;
      }

      Alert.alert('Senha redefinida', 'Senha atualizada com sucesso.', [{ text: 'OK', onPress: () => navigation.navigate('Login') }]);
    } catch (error) {
      console.error('Erro redefinir senha:', error);
      Alert.alert('Erro', 'Não foi possível redefinir a senha.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.screen}>
      <KeyboardAvoidingView style={styles.content} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={styles.card}>
          <Text style={styles.title}>Redefinir senha</Text>
          <Text style={styles.subtitle}>Digite sua nova senha para o e-mail: <Text style={styles.email}>{email}</Text></Text>

          <FormInput label="Nova senha" placeholder="Nova senha" value={novaSenha} onChange={setNovaSenha} isSecureValue={true} showPasswordStrength={true} />
          <FormInput label="Confirmar nova senha" placeholder="Confirmar nova senha" value={confirmarSenha} onChange={setConfirmarSenha} isSecureValue={true} />

          <TouchableOpacity style={[styles.button, loading && styles.buttonDisabled]} onPress={handleRedefinir} disabled={loading}>
            {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>Redefinir senha</Text>}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 24 },
  title: { fontSize: 32, fontFamily: 'Poppins_700Bold', color: '#1D1D1D', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#1D1D1D', opacity: 0.8, marginBottom: 16 },
  email: { color: '#006FCB' },
  input: { width: '100%', height: 52, borderRadius: 10, borderWidth: 1, borderColor: '#D1D5DB', backgroundColor: '#F4F6F8', paddingHorizontal: 16, marginBottom: 16, color: '#212121' },
  button: { width: '100%', height: 56, borderRadius: 12, backgroundColor: '#006FCB', justifyContent: 'center', alignItems: 'center' },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: '#FFFFFF', fontSize: 16 },
});
