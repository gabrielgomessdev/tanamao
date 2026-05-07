import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Appbar, Avatar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

const Header = ({ mostrarVoltar = false, mostrarAvatar = true }) => {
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

      {mostrarAvatar && (
        <TouchableOpacity onPress={() => navigation.navigate('MeuPerfil')}>
        <Avatar.Image
          style={styles.imgPerfil}
          size={25}
          source={require('../images/Doce_Beaga_Logo.png')}
        />
        </TouchableOpacity>
      )}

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