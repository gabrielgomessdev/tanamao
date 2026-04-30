import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';
import PesquisaFiltro from '../../components/PesquisaFiltro';
import ListaEstoque from '../../components/ListaEstoque';

const Estoque = () => {
  const navigation = useNavigation();

  const [selecionados, setSelecionados] = useState([]);
  const [menuAberto, setMenuAberto] = useState(false);

  const [filtro, setFiltro] = useState({
    busca: '',
    ordenacao: null,
  });

  const produtos = [
    {
      id: '1',
      codigo: '00000',
      nome: 'Exemplo 1',
      estoque: 301,
      valor: 0.01,
      local: 'Online',
    },
    {
      id: '2',
      codigo: 'PET014',
      nome: 'Exemplo 2',
      estoque: 0,
      valor: 1000.47,
      local: 'Não definido',
    },
    {
      id: '3',
      codigo: '000647',
      nome: 'Exemplo 3',
      estoque: 1001,
      valor: 56.47,
      local: 'Loja - Centro',
    },
    {
      id: '4',
      codigo: '015154',
      nome: 'Exemplo 4',
      estoque: 200,
      valor: 10.0,
      local: 'Não definido',
    },
    {
      id: '5',
      codigo: '540255',
      nome: 'Exemplo 5',
      estoque: 50,
      valor: 5.9,
      local: 'CD - Contagem',
    },
  ];

  const toggleSelecionado = (id) => {
    setSelecionados((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const podeMovimentar = selecionados.length === 1;

  const handleMovimentar = () => {
    if (!podeMovimentar) return;

    const produtoSelecionado = produtos.find((p) => p.id === selecionados[0]);

    navigation.navigate('MovimentarEstoque', {
      produto: produtoSelecionado,
    });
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

  return (
    <View style={styles.container}>
      <Header mostrarVoltar />
      <Titulo title="Estoque" />

      <Text style={styles.subtitle}>Nome do estabelecimento</Text>

      <View style={styles.grupo}>
        <Button
          mode="contained"
          style={styles.botao}
          labelStyle={styles.text}
          disabled={!podeMovimentar}
          onPress={handleMovimentar}>
          Movimentar
        </Button>

        <Button
          mode="contained"
          style={styles.botao}
          labelStyle={styles.text}
          onPress={() => setMenuAberto(!menuAberto)}>
          Mais ações
        </Button>
      </View>

      {menuAberto && (
        <View style={styles.menu}>
          <TouchableOpacity onPress={() => setMenuAberto(false)}>
            <Text style={styles.menuItem}>Exportar dados</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setMenuAberto(false);
              navigation.navigate('HistoricoMovimentacoes');
            }}>
            <Text style={styles.menuItem}>Ver histórico</Text>
          </TouchableOpacity>
        </View>
      )}

      <PesquisaFiltro onFiltrar={setFiltro} />

      <ScrollView contentContainerStyle={styles.content}>
        <ListaEstoque
          dados={produtosFiltrados}
          selecionados={selecionados}
          onSelecionar={toggleSelecionado}
        />
      </ScrollView>
    </View>
  );
};

export default Estoque;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    padding: 10,
  },

  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    paddingTop: 30,
    fontWeight: 'bold',
  },

  grupo: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 10,
    paddingTop: 30,
  },

  botao: {
    backgroundColor: '#006fcc',
    marginHorizontal: 5,
    borderRadius: 8,
  },

  text: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },

  menu: {
    position: 'absolute',
    top: 170,
    right: 20,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    elevation: 5,
    zIndex: 10,
  },

  menuItem: {
    padding: 10,
    fontSize: 14,
  },
});
