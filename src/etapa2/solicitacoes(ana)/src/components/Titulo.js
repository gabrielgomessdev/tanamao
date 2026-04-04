import React from 'react';
import { StyleSheet } from 'react-native';
import {Appbar} from 'react-native-paper';

const Titulo = ({title}) => {

  return(

    <Appbar.Header style={styles.barra} >
      <Appbar.Content titleStyle={{textAlign: 'center'}} title={title} />
    </Appbar.Header>

  );

}

const styles = StyleSheet.create({

  barra:{
    backgroundColor: '#00A2AD',
    fontWeight: 'bold',
    alignSelf: 'center',
    height: 45,
  }

});

export default Titulo;