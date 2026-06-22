import React, {
  useEffect,
  useState,
} from 'react';

import {
  listarMovimentacoes,
} from '../../services/movimentacoesService';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system/legacy';


import HomeHeader from '../../components/home/HomeHeader';
import PesquisaFiltro from '../../components/PesquisaFiltro';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HistoricoMovimentacoes = () => {
  const [filtro, setFiltro] = useState({
    busca: '',
    ordenacao: null,
  });

  const [menuAberto, setMenuAberto] = useState(false);

  const [movimentacoes, setMovimentacoes] =
    useState([]);

  useEffect(() => {
    carregarMovimentacoes();
  }, []);

  const carregarMovimentacoes = async () => {
    try {

      const usuario = JSON.parse(
        await AsyncStorage.getItem('@usuario')
      );

      const dados =
        await listarMovimentacoes();

      const movimentacoesPrestador =
        dados.filter(
          (mov) =>
            mov.id_prestador === usuario.id
        );

      setMovimentacoes(
        movimentacoesPrestador
      );

    } catch (error) {
      console.log(error);
    }
  };

  const aplicarFiltro = () => {
    let lista = [...movimentacoes];

    if (filtro.busca) {
      lista = lista.filter((item) =>
        (
          (item.produto || '') +
          (item.local || '') +
          (item.tipo || '')
        )
          .toLowerCase()
          .includes(filtro.busca.toLowerCase())
      );
    }


    if (filtro.tipo) {
      lista = lista.filter(
        (item) => item.tipo === filtro.tipo
      );
    }

    if (filtro.data) {
      const dataFiltro =
        new Date(filtro.data)
          .toLocaleDateString('pt-BR');

      lista = lista.filter(
        (item) => item.data === dataFiltro
      );
    }

    if (filtro.ordenacao === 'az') {
      lista.sort((a, b) =>
        (a.produto || '').localeCompare(
          b.produto || ''
        )
      );
    }

    if (filtro.ordenacao === 'local') {
      lista.sort((a, b) =>
        (a.local || '').localeCompare(
          b.local || ''
        )
      );
    }

    if (filtro.ordenacao === 'estoque') {
      lista.sort(
        (a, b) =>
          (b.quantidade || 0) -
          (a.quantidade || 0)
      );
    }

    return lista;
  };

  const listaFiltrada = aplicarFiltro();

  const logoHTML = `https://lh3.googleusercontent.com/u/0/d/1wkGn8V9oXp8SIUqOSj3imrB5MPTgDrp5`;

  const exportarPDF = async () => {
    const html = `
      <html>
        <head>
          <meta charset="UTF-8" />

          <style>
            body {
              font-family: Arial;
              padding: 24px;
              color: #1E293B;
            }

            .logo-area {
              width: 100%;
              text-align: center;
              margin-bottom: 10px;
            }

            .logo {
              width: 320px;
              height: auto;
            }

            h1 {
              text-align: center;
              color: #1976D2;
              margin-bottom: 5px;
            }

            .subtitle {
              text-align: center;
              color: #64748B;
              margin-bottom: 24px;
              font-size: 13px;
            }

            table {
              width: 100%;
              border-collapse: collapse;
            }

            th {
              background: #1976D2;
              color: #fff;
              padding: 12px;
              text-align: left;
              font-size: 13px;
            }

            td {
              padding: 12px;
              border-bottom: 1px solid #E2E8F0;
              font-size: 12px;
            }

            .entrada {
              color: #15803D;
              font-weight: bold;
            }

            .saida {
              color: #DC2626;
              font-weight: bold;
            }

            .footer {
              margin-top: 22px;
              text-align: center;
              color: #64748B;
              font-size: 11px;
            }
          </style>
        </head>

        <body>

          <div class="logo-area">
            <img
              src="${logoHTML}"
              class="logo"
            />
          </div>

          <h1>
            Histórico de Movimentações
          </h1>

          <div class="subtitle">
            Relatório gerado em
            ${new Date().toLocaleDateString('pt-BR')}
            às
            ${new Date().toLocaleTimeString('pt-BR')}
          </div>

          <table>
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Produto</th>
                <th>Qtd.</th>
                <th>Data</th>
                <th>Local</th>
                <th>Observação</th>
              </tr>
            </thead>

            <tbody>
              ${listaFiltrada
        .map(
          (item) => `
                    <tr>
                      <td class="${item.tipo === 'Entrada'
              ? 'entrada'
              : 'saida'
            }">
                        ${item.tipo}
                      </td>

                      <td>${item.produto}</td>

                      <td>${item.quantidade}</td>

                      <td>${item.data}</td>

                      <td>${item.local}</td>

                      <td>${item.observacao || '-'}</td>
                    </tr>
                  `
        )
        .join('')}
            </tbody>
          </table>

          <div class="footer">
            ${listaFiltrada.length}
            movimentações exportadas.
          </div>

        </body>
      </html>
    `;

    try {
      const { uri } =
        await Print.printToFileAsync({
          html,
        });

      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        UTI: '.pdf',
      });
    } catch (error) {
      console.log(error);
    }
  };

  const exportarCSV = async () => {

    const header =
      'Tipo,Produto,Quantidade,Data,Local,Observacao\n';

    const rows = listaFiltrada
      .map(
        (item) =>
          `"${item.tipo}","${item.produto}",${item.quantidade},"${item.data}","${item.local}","${item.observacao || '-'}"`
      )
      .join('\n');

    const csv = header + rows;

    const fileUri =
      FileSystem.documentDirectory +
      'historico_movimentacoes.csv';

    try {

      await FileSystem.writeAsStringAsync(
        fileUri,
        csv
      );

      await Sharing.shareAsync(fileUri, {
        mimeType: 'text/csv',
        dialogTitle:
          'Exportar histórico',
        UTI:
          'public.comma-separated-values-text',
      });

    } catch (error) {

      console.log(error);
    }
  };

  const renderItem = ({ item }) => {
    const entrada =
      item.tipo?.toLowerCase() ===
      'entrada';

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View
            style={[
              styles.tipoBadge,
              entrada
                ? styles.badgeEntrada
                : styles.badgeSaida,
            ]}>
            <Ionicons
              name={
                entrada
                  ? 'arrow-down-outline'
                  : 'arrow-up-outline'
              }
              size={14}
              color={
                entrada ? '#15803D' : '#DC2626'
              }
            />

            <Text
              style={[
                styles.tipoText,
                {
                  color: entrada
                    ? '#15803D'
                    : '#DC2626',
                },
              ]}>
              {item.tipo}
            </Text>
          </View>

          <Text style={styles.data}>
            {item.data}
          </Text>
        </View>

        <Text style={styles.nome}>
          {item.produto}
        </Text>

        <View style={styles.infoRow}>
          <Ionicons
            name="cube-outline"
            size={15}
            color="#64748B"
          />

          <Text style={styles.info}>
            Quantidade: {item.quantidade}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons
            name="location-outline"
            size={15}
            color="#64748B"
          />

          <Text style={styles.info}>
            {item.local}
          </Text>
        </View>

        {!!item.observacao && (
          <View style={styles.obsBox}>
            <Text style={styles.obsLabel}>
              Observação
            </Text>

            <Text style={styles.obsText}>
              {item.observacao}
            </Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.page}>
      <View style={styles.fixedHeader}>
        <View style={styles.headerContent}>
          <HomeHeader />
        </View>

        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            Histórico de movimentações
          </Text>
        </View>
      </View>

      <Text style={styles.subtitle}>
        Histórico de entradas e saídas
        do estoque
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.exportButton}
          onPress={() =>
            setMenuAberto(!menuAberto)
          }>
          <Ionicons
            name="download-outline"
            size={18}
            color="#1976D2"
          />

          <Text style={styles.exportButtonText}>
            Exportar
          </Text>
        </TouchableOpacity>
      </View>

      {menuAberto && (
        <View style={styles.menu}>
          <TouchableOpacity
            style={styles.menuItemContainer}
            onPress={() => {
              setMenuAberto(false);
              exportarPDF();
            }}>
            <Ionicons
              name="document-text-outline"
              size={18}
              color="#374151"
            />

            <Text style={styles.menuItem}>
              Exportar PDF
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItemContainer}
            onPress={() => {
              setMenuAberto(false);
              exportarCSV();
            }}>
            <Ionicons
              name="grid-outline"
              size={18}
              color="#374151"
            />

            <Text style={styles.menuItem}>
              Exportar CSV
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <PesquisaFiltro
        onFiltrar={setFiltro}
        mostrarTipo
        mostrarData
      />

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          Movimentações encontradas
        </Text>

        <Text style={styles.infoDescription}>
          {listaFiltrada.length}{' '}
          movimentações registradas.
        </Text>
      </View>

      <View style={styles.divider} />

      <FlatList
        data={listaFiltrada}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          styles.listContent
        }
        style={{ flex: 1 }}
        onScrollBeginDrag={() =>
          setMenuAberto(false)
        }
        ListFooterComponent={() => (
          <View style={styles.footer}>
            <Ionicons
              name="checkmark-circle-outline"
              size={18}
              color="#94A3B8"
            />

            <Text style={styles.footerText}>
              Fim da lista
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Nenhuma movimentação encontrada
          </Text>
        }
      />
    </View>
  );
};

export default HistoricoMovimentacoes;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },

  page: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  fixedHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    backgroundColor: '#FFFFFF',
  },

  headerContent: {
    paddingHorizontal: 24,
    paddingTop: 42,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
  },

  titleContainer: {
    width: '100%',
    backgroundColor: '#00A2AD',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },

  container: {
    paddingTop: 200,
    paddingHorizontal: 10,
    paddingBottom: 30,
  },

  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    color: '#64748B',
    paddingTop: 200,
    paddingBottom: 18,
    paddingHorizontal: 30,
    lineHeight: 22,
  },

  actions: {
    alignItems: 'center',
    marginBottom: 14,
  },

  exportButton: {
    width: 160,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#DCE5F0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  exportButtonText: {
    color: '#1976D2',
    fontSize: 14,
    fontWeight: 'bold',
  },

  menu: {
    position: 'absolute',
    top: 208,
    right: 18,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 6,
    zIndex: 999,
    minWidth: 220,
    overflow: 'hidden',
  },

  menuItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },

  menuItem: {
    fontSize: 14,
    color: '#1F2937',
  },

  infoCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    padding: 18,
    marginHorizontal: 10,
    marginBottom: 14,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1D1D1D',
    marginBottom: 4,
  },

  infoDescription: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 21,
  },

  divider: {
    height: 1,
    width: '82%',
    alignSelf: 'center',
    backgroundColor: '#E2E8F0',
    marginBottom: 8,
  },

  listContent: {
    paddingHorizontal: 10,
    paddingTop: 6,
    paddingBottom: 14,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
    marginBottom: 12,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  tipoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },

  badgeEntrada: {
    backgroundColor: '#DCFCE7',
  },

  badgeSaida: {
    backgroundColor: '#FEE2E2',
  },

  tipoText: {
    fontSize: 12,
    fontWeight: 'bold',
  },

  data: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
  },

  nome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 12,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },

  info: {
    fontSize: 13,
    color: '#64748B',
  },

  obsBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
  },

  obsLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#475569',
    marginBottom: 4,
  },

  obsText: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 20,
  },

  vazio: {
    textAlign: 'center',
    marginTop: 40,
    color: '#94A3B8',
    fontSize: 14,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingTop: 6,
    paddingBottom: 2,
  },

  footerText: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
  },
});