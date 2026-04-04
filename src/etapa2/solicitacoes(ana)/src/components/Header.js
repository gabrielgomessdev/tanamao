import React from 'react';
import { StyleSheet } from 'react-native';
import {Appbar} from 'react-native-paper';

const Header = () => {

  return(

    <Appbar.Header style={styles.header}>
      <Appbar.Content titleStyle={{fontWeight: 'bold'}} title="Tá na Mão!" />
    </Appbar.Header>
  );

}

const styles = StyleSheet.create({

  header:{
    backgroundColor: '#093A6B',
    fontWeight: 'bolder',
    marginTop: 25,
  }

});

export default Header;