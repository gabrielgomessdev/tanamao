import { StyleSheet, View } from 'react-native';
import { Searchbar, IconButton } from 'react-native-paper';

const PesquisaFiltro = () => {
  return (
    <View style={styles.grupo}>
      <Searchbar style={styles.pesquisa} placeholder="Pesquisar..." />
      <IconButton style={styles.filtro}
        icon="filter"
        onPress={() => console.log('Pressed')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  grupo: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 27,
    margin: 15,
  },
  pesquisa: {
  flex: 1,
  borderRadius: 30,
  backgroundColor: '#D9D9D9',
},

});

export default PesquisaFiltro;
