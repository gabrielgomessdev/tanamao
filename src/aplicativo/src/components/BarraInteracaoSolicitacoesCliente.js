import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { Share2, Star, TriangleAlert, Ban } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TouchableRipple } from 'react-native-paper';

// Propriedades que impactam o funcionamento/exibição do meu componente
const BarraInteracao = ({ status, status_pagamento, onCancelar, onEnviar, avaliacaoPrestador, avaliacaoCliente, onAvaliar, onRelatarProblema }) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[
      styles.barraRodape, 
      { 
        height: 70 + insets.bottom, 
        paddingBottom: Math.max(insets.bottom, 12) 
      }
    ]}>
      
      {status === 'em análise' && (
        <View style={styles.containerBotao}>
            <TouchableRipple 
              style={[styles.botaoCaixa, { backgroundColor: '#FDF2F2' }]} 
              onPress={onCancelar}
              borderRadius={12}
            >
              <View style={styles.conteudoBotao}>
                <Ban size={22} color="#E63946" strokeWidth={2.3} />
                <Text style={[styles.labelBotao, { color: '#E63946' }]}>Cancelar</Text>
              </View>
            </TouchableRipple>
        </View>
      )}

      {(status === 'finalizado' && status_pagamento === 'pago' && !avaliacaoPrestador && avaliacaoCliente) && (
        <View style={styles.containerBotao}>
          <TouchableRipple 
            style={[styles.botaoCaixa, { backgroundColor: '#FEF9E6' }]} 
            onPress={() => "pressed"}
            borderRadius={12}
          >
            <View style={styles.conteudoBotao}>
              <Star size={22} color="#D97706" strokeWidth={2.3} />
              <Text style={[styles.labelBotao, { color: '#D97706' }]} numberOfLines={1}>Aguardando prestador</Text>
            </View>
          </TouchableRipple>
        </View>
      )}


      {(status === 'finalizado' && status_pagamento === 'pago' && !avaliacaoCliente) && (
        <View style={styles.containerBotao}>
          <TouchableRipple 
            style={[styles.botaoCaixa, { backgroundColor: '#FEF9E6' }]} 
            onPress={onAvaliar}
            borderRadius={12}
          >
            <View style={styles.conteudoBotao}>
              <Star size={22} color="#D97706" strokeWidth={2.3} />
              <Text style={[styles.labelBotao, { color: '#D97706' }]} numberOfLines={1}>Avaliar prestador</Text>
            </View>
          </TouchableRipple>
        </View>
      )}

      {(status === 'recusado' || status === 'cancelado') && (
        <View style={styles.containerStatusFinal}>
          <Text style={styles.textoStatusFinal}>
            Essa solicitação foi recusada ou cancelada.
          </Text>
        </View>
      )}

      {(status === 'finalizado' && avaliacaoPrestador && avaliacaoCliente) && (
          <View style={styles.containerBotao}>
            <TouchableRipple 
              style={[styles.botaoCaixa, { backgroundColor: '#FEF9E6' }]}
              borderRadius={12}
            >
              <View style={styles.conteudoBotao}>
                <Star size={22} color="#D97706" strokeWidth={2.3} />
                <Text style={[styles.labelBotao, { color: '#D97706' }]} numberOfLines={1}>Avaliação: {avaliacaoPrestador.toFixed(1)}</Text>
              </View>
            </TouchableRipple>
          </View>
      )}

      <View style={styles.containerBotao}>
        <TouchableRipple 
          style={[styles.botaoCaixa, { backgroundColor: '#F3E8FF' }]} 
          onPress={onRelatarProblema}
          borderRadius={12}
        >
            <View style={styles.conteudoBotao}>
                <TriangleAlert size={22} color="#3730A3" strokeWidth={2.3} />
                <Text style={[styles.labelBotao, { color: '#3730A3', flexShrink: 1}]}>Relatar problema</Text>
            </View>
        </TouchableRipple>
      </View>

      {(status !== "recusado" && status !== "cancelado") && (
        <View style={styles.containerBotao}>
          <TouchableRipple 
            style={[styles.botaoCaixa, { backgroundColor: '#F3F4F6' }]} 
            onPress={onEnviar}
            borderRadius={12}
          >
            <View style={styles.conteudoBotao}>
              <Share2 size={22} color="#5F6875" strokeWidth={2.3} />
              <Text style={[styles.labelBotao, { color: '#5F6875' }]}>Enviar</Text>
            </View>
          </TouchableRipple>
        </View>
      )}

    </View>
  );
};

const styles = StyleSheet.create({
  barraRodape: {
    flexDirection: 'row',
    paddingTop: 12,
    paddingHorizontal: 8,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E6E9EF',
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: -2 },
  },
  containerBotao: {
    flex: 1,
    paddingHorizontal: 4,
  },
  botaoCaixa: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    paddingVertical: 8,
  },
  conteudoBotao: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  labelBotao: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    width: '100%',
  },
  containerStatusFinal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoStatusFinal: {
    color: '#5F6875',
    fontWeight: '600',
    fontSize: 13,
  }
});

export default BarraInteracao;