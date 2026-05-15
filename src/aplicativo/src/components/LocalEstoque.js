import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const LocalEstoque = ({
  dados,
  onEditar,
  onExcluir,
}) => {
  return (
    <>
      {dados.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.cardTop}>
            <View style={styles.iconArea}>
              <Ionicons
                name="location-outline"
                size={20}
                color="#1976D2"
              />
            </View>

            <View style={styles.infoArea}>
              <Text style={styles.nome}>
                {item.nome}
              </Text>

              <Text
                style={[
                  styles.estoque,
                  item.estoque === 0 &&
                    styles.estoqueZero,
                ]}>
                {item.estoque.toLocaleString(
                  'pt-BR'
                )}{' '}
                produtos em estoque
              </Text>

              {!!item.endereco && (
                <Text style={styles.extraInfo}>
                  {item.endereco}
                </Text>
              )}
            </View>
          </View>

          <View style={styles.cardFooter}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() =>
                onEditar(item)
              }>
              <Ionicons
                name="create-outline"
                size={16}
                color="#1976D2"
              />

              <Text style={styles.actionText}>
                Editar
              </Text>
            </TouchableOpacity>

            {item.estoque === 0 && (
              <TouchableOpacity
                style={
                  styles.actionButtonDelete
                }
                onPress={() =>
                  onExcluir(item.id)
                }>
                <Ionicons
                  name="trash-outline"
                  size={16}
                  color="#DC2626"
                />

                <Text
                  style={
                    styles.actionDeleteText
                  }>
                  Excluir
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      ))}
    </>
  );
};

export default LocalEstoque;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E8EEF5',
    padding: 16,
    marginBottom: 12,
  },

  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  iconArea: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  infoArea: {
    flex: 1,
  },

  nome: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 5,
  },

  estoque: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 5,
    fontWeight: '500',
  },

  estoqueZero: {
    color: '#DC2626',
    fontWeight: '700',
  },

  extraInfo: {
    fontSize: 12,
    color: '#94A3B8',
    lineHeight: 18,
  },

  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },

  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 12,
  },

  actionText: {
    color: '#1976D2',
    fontSize: 13,
    fontWeight: '600',
  },

  actionButtonDelete: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 12,
  },

  actionDeleteText: {
    color: '#DC2626',
    fontSize: 13,
    fontWeight: '600',
  },
});