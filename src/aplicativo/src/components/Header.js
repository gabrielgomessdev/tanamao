import React from 'react';
import { StyleSheet } from 'react-native';
import {Appbar, Avatar} from 'react-native-paper';

const Header = () => {

  return(

    <Appbar.Header style={styles.header}>
      <Appbar.Content titleStyle={{fontWeight: 'bold'}} title="Tá na Mão!" />
      <Avatar.Image style={styles.imgPerfil} size={25} source={require('../images/shop.jpg')} />
    </Appbar.Header>
  );

}

const styles = StyleSheet.create({

  header:{
    backgroundColor: '#093A6B',
    fontWeight: 'bolder',
    marginTop: 20,
  },

  imgPerfil:{
    marginRight: 10,
  }

});

export default Header;