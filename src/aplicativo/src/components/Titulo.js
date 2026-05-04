import React from 'react';
import { StyleSheet } from 'react-native';
import {Appbar} from 'react-native-paper';

const Titulo = ({ title, iconLeft, onPressLeft, iconRight, onPressRight }) => {

  return(

    <Appbar.Header style={styles.barra} >
      {iconLeft && <Appbar.Action icon={iconLeft} onPress={onPressLeft} color="white" size={20} />}
      <Appbar.Content titleStyle={{textAlign: 'center'}} title={title} />
      {iconRight && <Appbar.Action icon={iconRight} onPress={onPressRight} color="white" size={20} />}
    </Appbar.Header>

  );

}

const styles = StyleSheet.create({

  barra:{
    backgroundColor: '#00A2AD',
    fontWeight: 'bold',
    alignSelf: 'center',
    height: 40,
  }

});

export default Titulo;