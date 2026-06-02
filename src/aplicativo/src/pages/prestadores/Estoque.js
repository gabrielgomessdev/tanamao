import React, {
  useState,
  useEffect,
  useCallback
} from 'react';

import {
  useFocusEffect,
} from '@react-navigation/native';

import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  Pressable,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing'
import * as FileSystem from 'expo-file-system/legacy';

import HomeHeader from '../../components/home/HomeHeader';
import PesquisaFiltro from '../../components/PesquisaFiltro';
import ListaEstoque from '../../components/ListaEstoque';
import { listarEstoque } from '../../services/estoqueService';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../../services/api';

const Estoque = () => {
  const navigation = useNavigation();

  const [selecionados, setSelecionados] = useState([]);
  const [menuAberto, setMenuAberto] = useState(false);

  const [filtro, setFiltro] = useState({
    busca: '',
    ordenacao: null,
  });

  const [produtos, setProdutos] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useFocusEffect(
    useCallback(() => {
      carregarEstoque();
    }, [])
  );

  const [nomeNegocio, setNomeNegocio] =
    useState('');

  useEffect(() => {
    carregarNomeNegocio();
  }, []);

  const carregarNomeNegocio = async () => {
    try {

      const userStorage =
        await AsyncStorage.getItem('@usuario');

      const userLogado =
        userStorage
          ? JSON.parse(userStorage)
          : null;

      if (!userLogado) {
        return;
      }

      const response = await fetch(
        `${API_URL}/prestadores`
      );

      const prestadores =
        await response.json();

      const prestador =
        prestadores.find(
          (p) => p.id_usuario === userLogado.id
        );

      setNomeNegocio(
        prestador?.nome_negocio || ''
      );

    } catch (error) {
      console.log(error);
    }
  };


  const carregarEstoque = async () => {
    try {
      setLoading(true);

      const userStorage =
        await AsyncStorage.getItem('@usuario');

      const userLogado =
        userStorage
          ? JSON.parse(userStorage)
          : null;

      if (!userLogado) {
        setProdutos([]);
        return;
      }

      const prestadoresResponse = await fetch(
        `${API_URL}/prestadores`
      );

      const prestadores =
        await prestadoresResponse.json();

      const prestador =
        prestadores.find(
          (p) => p.id_usuario === userLogado.id
        );

      if (!prestador) {
        console.log(
          'Prestador não encontrado'
        );

        setProdutos([]);
        return;
      }

      const dados =
        await listarEstoque();

      const produtosDoPrestador =
        dados.filter(
          (produto) =>
            produto.id_prestador ===
            prestador.id_prestador
        );

      setProdutos(produtosDoPrestador);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Text>
          Carregando estoque...
        </Text>
      </View>
    );
  }

  const toggleSelecionado = (id) => {
    setSelecionados((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const podeMovimentar = selecionados.length === 1;

  const handleMovimentar = () => {
    if (!podeMovimentar) return;

    const produtoSelecionado =
      produtosFiltrados.find(
        (p) => p.id === selecionados[0]
      );

    navigation.navigate(
      'MovimentarEstoque',
      {
        produto: produtoSelecionado,
      }
    );
  };

  const produtosFiltrados = produtos
    .filter((p) =>
      (p.nome + p.codigo + (p.local || ''))
        .toLowerCase()
        .includes(filtro.busca.toLowerCase())
    )
    .sort((a, b) => {
      switch (filtro.ordenacao) {
        case 'az':
          return a.nome.localeCompare(b.nome);

        case 'estoque':
          return b.estoque - a.estoque;

        case 'local':
          return (a.local || '').localeCompare(b.local || '');

        default:
          return 0;
      }
    });

  const produtosExportar =
    selecionados.length > 0
      ? produtosFiltrados.filter((p) =>
        selecionados.includes(p.id)
      )
      : produtosFiltrados;

  const logoHTML =
    'https://lh3.googleusercontent.com/u/0/d/1wkGn8V9oXp8SIUqOSj3imrB5MPTgDrp5';

  const exportarPDF = async () => {
    const html = `
      <html>
        <head>
          <meta charset="UTF-8" />

          <style>
            body{
              font-family: Arial;
              padding: 24px;
              color: #1E293B;
            }

            .logo-area{
              width: 100%;
              text-align: center;
              margin-bottom: 18px;
            }

            .logo{
              width: 240px;
            }

            .title{
              text-align: center;
              font-size: 28px;
              font-weight: bold;
              color: #1976D2;
              margin-bottom: 4px;
            }

            .subtitle{
              text-align: center;
              font-size: 13px;
              color: #64748B;
              margin-bottom: 26px;
            }

            .card{
              background: #F8FAFC;
              border: 1px solid #E2E8F0;
              border-radius: 14px;
              padding: 16px;
              margin-bottom: 18px;
            }

            .card-title{
              font-size: 16px;
              font-weight: bold;
              margin-bottom: 4px;
            }

            .card-description{
              font-size: 13px;
              color: #64748B;
            }

            table{
              width: 100%;
              border-collapse: collapse;
              overflow: hidden;
              border-radius: 14px;
            }

            thead{
              background: #1976D2;
              color: #fff;
            }

            th{
              text-align: left;
              padding: 14px;
              font-size: 13px;
            }

            td{
              padding: 14px;
              border-bottom: 1px solid #E2E8F0;
              font-size: 13px;
            }

            tr:nth-child(even){
              background: #F8FAFC;
            }

            .estoque-zero{
              color: #DC2626;
              font-weight: bold;
            }

            .footer{
              margin-top: 22px;
              text-align: center;
              color: #94A3B8;
              font-size: 12px;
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

          <div class="title">
            Relatório de Estoque
          </div>

          <div class="subtitle">
            Gerado em
            ${new Date().toLocaleDateString('pt-BR')}
            às
            ${new Date().toLocaleTimeString('pt-BR')}
          </div>

          <div class="card">
            <div class="card-title">
              Produtos exportados
            </div>

            <div class="card-description">
              ${selecionados.length > 0
        ? `${selecionados.length} produto(s) selecionado(s)`
        : `${produtosFiltrados.length} produtos do estoque`
      }
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Produto</th>
                <th>Estoque</th>
                <th>Valor</th>
                <th>Local</th>
              </tr>
            </thead>

            <tbody>
              ${produtosExportar
        .map(
          (item) => `
                    <tr>
                      <td>${item.codigo}</td>

                      <td>${item.nome}</td>

                      <td class="${item.estoque === 0
              ? 'estoque-zero'
              : ''
            }">
                        ${item.estoque}
                      </td>

                      <td>
                        R$ ${item.valor.toLocaleString(
              'pt-BR',
              {
                minimumFractionDigits: 2,
              }
            )}
                      </td>

                      <td>${item.local}</td>
                    </tr>
                  `
        )
        .join('')}
            </tbody>
          </table>

          <div class="footer">
            ${produtosExportar.length
      } produto(s) listado(s) no relatório.
          </div>

        </body>
      </html>
    `;

    try {
      const { uri } = await Print.printToFileAsync({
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
      'Código,Produto,Estoque,Valor,Local\n';

    const rows = produtosExportar
      .map(
        (item) =>
          `${item.codigo},"${item.nome}",${item.estoque},${item.valor},"${item.local}"`
      )
      .join('\n');

    const csv = header + rows;

    const fileUri =
      FileSystem.documentDirectory +
      'estoque.csv';

    try {
      await FileSystem.writeAsStringAsync(
        fileUri,
        csv
      );

      await Sharing.shareAsync(fileUri, {
        mimeType: 'text/csv',
        dialogTitle: 'Exportar estoque',
        UTI:
          'public.comma-separated-values-text',
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Pressable
      style={styles.page}
      onPress={() => setMenuAberto(false)}>

      <View style={styles.fixedHeader}>
        <View style={styles.headerContent}>
          <HomeHeader />
        </View>

        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            Estoque
          </Text>
        </View>
      </View>

      <Text style={styles.subtitle}>
        {'Gerencie o estoque de ' + (nomeNegocio || '_seu negócio_')}
      </Text>

      <View style={styles.grupo}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            styles.botaoPrincipal,
            !podeMovimentar &&
            styles.botaoDesabilitado,
          ]}
          onPress={handleMovimentar}>
          <Ionicons
            name="swap-horizontal"
            size={16}
            color="#fff"
          />

          <Text style={styles.textoBotaoPrincipal}>
            Movimentar
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.botaoSecundario}
          onPress={(e) => {
            e.stopPropagation();
            setMenuAberto(!menuAberto);
          }}>
          <Ionicons
            name="ellipsis-horizontal"
            size={16}
            color="#1976D2"
          />

          <Text style={styles.textoBotaoSecundario}>
            Mais ações
          </Text>
        </TouchableOpacity>
      </View>

      {selecionados.length > 1 && (
        <Text style={styles.helperText}>
          Selecione apenas 1 produto para
          movimentar.
        </Text>
      )}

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

          <TouchableOpacity
            style={styles.menuItemContainer}
            onPress={() => {
              setMenuAberto(false);

              navigation.navigate(
                'HistoricoMovimentacoes'
              );
            }}>
            <Ionicons
              name="time-outline"
              size={18}
              color="#374151"
            />

            <Text style={styles.menuItem}>
              Ver histórico
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <PesquisaFiltro
        onFiltrar={setFiltro}
      />

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          Produtos encontrados
        </Text>

        <Text style={styles.infoDescription}>
          {produtosFiltrados.length} produtos
          cadastrados em estoque.
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.statusBar}>
        <Text style={styles.statusText}>
          {selecionados.length} selecionado
          {selecionados.length !== 1
            ? 's'
            : ''}{' '}
          de {produtosFiltrados.length}{' '}
          produto
          {produtosFiltrados.length !== 1
            ? 's'
            : ''}
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <ListaEstoque
          dados={produtosFiltrados}
          selecionados={selecionados}
          onSelecionar={toggleSelecionado}
        />

        <View style={styles.fimLista}>
          <Ionicons
            name="checkmark-circle-outline"
            size={18}
            color="#94A3B8"
          />

          <Text style={styles.fimListaTexto}>
            Fim da lista
          </Text>
        </View>
      </ScrollView>
    </Pressable>
  );
};

export default Estoque;

const styles = StyleSheet.create({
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
    paddingTop: 220,
    paddingHorizontal: 10,
    paddingBottom: 30,
  },

  content: {
    paddingTop: 2,
    paddingBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    paddingTop: 200,
    fontWeight: 'bold',
    color: '#5B6470',
  },

  grupo: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginTop: 24,
    marginBottom: 14,
  },

  botaoPrincipal: {
    width: 150,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#1976D2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  botaoSecundario: {
    width: 150,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#DCE5F0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  textoBotaoPrincipal: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },

  textoBotaoSecundario: {
    color: '#1976D2',
    fontSize: 13,
    fontWeight: 'bold',
  },

  botaoDesabilitado: {
    opacity: 0.5,
  },

  helperText: {
    color: '#DC2626',
    fontSize: 13,
    marginBottom: 12,
    textAlign: 'center',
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

  statusBar: {
    paddingHorizontal: 14,
    paddingBottom: 10,
    paddingTop: 10,
  },

  statusText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },

  divider: {
    height: 1,
    width: '82%',
    alignSelf: 'center',
    backgroundColor: '#E2E8F0',
    margin: 6,
  },

  menu: {
    position: 'absolute',
    top: 185,
    right: 16,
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

  fimLista: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingTop: 8,
    paddingBottom: 5,
  },

  fimListaTexto: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
  },
});