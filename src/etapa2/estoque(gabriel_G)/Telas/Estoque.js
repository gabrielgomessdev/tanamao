import { StyleSheet, View, Text } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';

import Header from '../components/Header';
import Container from '../components/Container';
import Body from '../components/Body';
import Navbar from '../components/navbar';
import PesquisaFiltro from '../components/PesquisaFiltro';

const Estoque = ({ setTela }) => {
  return (
    <>
      <Header title={'APP'} setTela={setTela}/>
      <Container>
        <Text style={styles.title}>Estoque</Text>
        <Text style={styles.subtitle}>Nome do estabelecimento</Text>
        <Body />
        <PesquisaFiltro />
      </Container>
      <Navbar />
    </>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 25,
    textAlign: 'center',
    margin: 18,
    fontWeight: 'bold',
    paddingTop: 12,
    paddingBottom: 0,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 5,
    marginBottom: 15,
    paddingBottom: 12,
  },
});

export default Estoque;