import React from 'react';
import { StyleSheet } from 'react-native';
import { Appbar, Avatar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

const Header = ({ mostrarVoltar = false }) => {
  const navigation = useNavigation();

  return (
    <Appbar.Header style={styles.header}>

      {mostrarVoltar && (
        <Appbar.BackAction onPress={() => navigation.goBack()} />
      )}

      <Appbar.Content
        title="Tá na Mão!"
        titleStyle={{ fontWeight: 'bold' }}
      />

      <Avatar.Image
        style={styles.imgPerfil}
        size={25}
        source={require('../images/shop.jpg')}
      />

    </Appbar.Header>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#093A6B',
    marginTop: 20,
  },
  imgPerfil: {
    marginRight: 10,
  }
});

export default Header;