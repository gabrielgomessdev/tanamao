import { Text, StyleSheet, View } from 'react-native';
import { Button, Appbar } from 'react-native-paper';

const Home = ({ setTela }) => {
  return (
    <>
      <View style={styles.title}>
        <Appbar.Header style={styles.header}>
          <Appbar.Content
            title={'APP'}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              alignItems: 'center',
            }}
            titleStyle={styles.title}
          />
        </Appbar.Header>
      </View>

      <Button
        style={styles.button}
        mode="contained"
        onPress={() => setTela('estoque')}>
        Estoque
      </Button>
    </>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    elevation: 0,
    backgroundColor: '#015C91',
  },
  button: {
    margin: 'auto',
  },
});

export default Home;
