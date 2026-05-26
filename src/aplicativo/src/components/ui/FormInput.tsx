import { View, Text, TextInput, StyleSheet, TouchableOpacity, ReturnKeyTypeOptions, TextInputSubmitEditingEventData, NativeSyntheticEvent, DimensionValue } from 'react-native'
import React, { RefObject, useState } from 'react'
import { Check } from 'lucide-react-native';

function avaliarSenha(senha: string) {
  const buildResultado = (
    nivel: 'fraca' | 'boa' | 'forte',
    cor: string,
    largura: DimensionValue,
  ) => ({ nivel, cor, largura });

  const temMaiuscula = /[A-Z]/.test(senha);
  const temMinuscula = /[a-z]/.test(senha);
  const temNumero = /[0-9]/.test(senha);
  const temEspecial = /[^A-Za-z0-9]/.test(senha);
  const temTamanho = senha.length >= 8;

  const criterios = [temMaiuscula, temMinuscula, temNumero, temEspecial, temTamanho];
  const atingidos = criterios.filter(Boolean).length;

  if (atingidos <= 2) return buildResultado('fraca', '#E53935', '33%');
  if (atingidos <= 4) return buildResultado('boa', '#FB8C00', '66%');
  return buildResultado('forte', '#43A047', '100%');
}

type FormInputProps = {
  label: string;
  placeholder: string;
  value?: string;
  onChange?: (text: string) => void;
  isSecureValue?: boolean;
  showPasswordStrength?: boolean;
  helperText?: string;
  helperTextColor?: string;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  multiline?: boolean;
  numberOfLines?: number;
  inputRef?: RefObject<TextInput | null>;
  returnKeyType?: ReturnKeyTypeOptions;
  onSubmitEditing?: (e: NativeSyntheticEvent<TextInputSubmitEditingEventData>) => void;
  blurOnSubmit?: boolean;
  onBlur?: () => void;
};

export default function FormInput({
  label,
  placeholder,
  value,
  onChange,
  isSecureValue,
  showPasswordStrength,
  helperText,
  helperTextColor,
  keyboardType,
  multiline,
  numberOfLines,
  inputRef,
  returnKeyType,
  onSubmitEditing,
  blurOnSubmit,
  onBlur,
}: FormInputProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isSecureField = Boolean(isSecureValue);
  const currentValue = value ?? '';
  const passwordStrength =
    isSecureField && showPasswordStrength && currentValue.length > 0
      ? avaliarSenha(currentValue)
      : null;
  const requisitos = [
    { ok: /[A-Z]/.test(currentValue), label: '1 maiuscula' },
    { ok: /[a-z]/.test(currentValue), label: '1 minuscula' },
    { ok: /[0-9]/.test(currentValue), label: '1 numero' },
    { ok: /[^A-Za-z0-9]/.test(currentValue), label: '1 especial' },
    { ok: currentValue.length >= 8, label: 'minimo 8 caracteres' },
  ];

  return (
    <View style={styles.inputComponent}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrapper}>
        <TextInput
          ref={inputRef}
          style={[
            styles.textInput,
            isSecureField && styles.textInputWithButton,
            multiline && styles.textArea,
          ]}
          value={currentValue}
          placeholder={placeholder}
          placeholderTextColor="#6B7280"
          selectionColor="#006FCB"
          onChangeText={onChange}
          secureTextEntry={isSecureField && !isPasswordVisible}
          autoCapitalize="none"
          keyboardType={keyboardType || 'default'}
          multiline={multiline}
          numberOfLines={numberOfLines}
          textAlignVertical={multiline ? 'top' : 'center'}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          blurOnSubmit={blurOnSubmit}
          onBlur={onBlur}
        />

        {isSecureField && (
          <TouchableOpacity
            style={styles.toggleButton}
            onPress={() => setIsPasswordVisible(prev => !prev)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.toggleButtonText}>
              {isPasswordVisible ? 'Ocultar' : 'Mostrar'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {passwordStrength && (
        <View style={styles.passwordFeedback}>
          <View style={styles.strengthTrack}>
            <View
              style={[
                styles.strengthFill,
                {
                  width: passwordStrength.largura,
                  backgroundColor: passwordStrength.cor,
                },
              ]}
            />
          </View>
          <Text style={[styles.strengthLabel, { color: passwordStrength.cor }]}>
            Senha {passwordStrength.nivel}
          </Text>

          <View style={styles.requirementsList}>
            {requisitos.map(({ ok, label }) => (
              <View key={label} style={styles.requirementItem}>
                <View
                  style={[
                    styles.requirementIcon,
                    ok && styles.requirementIconOk,
                  ]}
                >
                  {ok ? <Check size={12} color="#FFFFFF" strokeWidth={3} /> : null}
                </View>
                <Text
                  style={[styles.requirementText, ok && styles.requirementOk]}
                >
                  {label}
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {helperText ? (
        <Text style={[styles.helperText, helperTextColor ? { color: helperTextColor } : null]}>
          {helperText}
        </Text>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create( {
    inputComponent:{
        gap: 8,
    },
    label:{
        fontSize: 14,
        color: '#1D1D1D',
        fontFamily: 'Poppins_400Regular',
    },
    inputWrapper: {
        position: 'relative',
        justifyContent: 'center',
        marginBottom: 12,
    },
    textInput:{
        backgroundColor: '#EAEAEA',
        color: '#1D1D1D',
        paddingVertical: 16,
        paddingHorizontal: 16,
        borderRadius: 8,
        fontFamily: 'Poppins_400Regular',
        fontSize: 14,
    },
    textInputWithButton: {
        paddingRight: 92,
    },
    textArea: {
        minHeight: 110,
        paddingTop: 16,
        paddingRight: 16,
    },
    passwordFeedback: {
        marginTop: -4,
        marginBottom: 12,
    },
    strengthTrack: {
        height: 6,
        borderRadius: 999,
        backgroundColor: '#D1D5DB',
        overflow: 'hidden',
    },
    strengthFill: {
        height: '100%',
        borderRadius: 999,
    },
    strengthLabel: {
        marginTop: 8,
        fontSize: 12,
        fontFamily: 'Poppins_700Bold',
        textTransform: 'capitalize',
    },
    requirementsList: {
        marginTop: 6,
        gap: 4,
    },
    requirementItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    requirementIcon: {
        width: 16,
        height: 16,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: '#9CA3AF',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
    },
    requirementIconOk: {
        borderColor: '#43A047',
        backgroundColor: '#43A047',
    },
    requirementText: {
        color: '#6B7280',
        fontSize: 12,
        fontFamily: 'Poppins_400Regular',
    },
    requirementOk: {
        color: '#43A047',
    },
    toggleButton: {
        position: 'absolute',
        right: 16,
        alignSelf: 'center',
    },
    toggleButtonText: {
        color: '#006FCB',
        fontSize: 13,
        fontFamily: 'Poppins_700Bold',
    },
    helperText: {
        marginTop: -4,
        marginBottom: 12,
        fontSize: 12,
        color: '#E53935',
        fontFamily: 'Poppins_400Regular',
    }
})
