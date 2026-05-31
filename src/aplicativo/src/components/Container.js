import React from 'react';
import { StyleSheet, View } from 'react-native';

const Container = ({children}) => {

  return(

    <View style={styles.container}>{children}</View>

  );

}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor: '#F4F6F9'
  }

});

export default Container;