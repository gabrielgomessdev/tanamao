import React from 'react';
import {StyleSheet, View} from 'react-native';

const Body = ({children}) => {
  
  return(

    <View style={styles.body}>
      {children}
    </View>

  );

};

const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: '#F4F6F9',
    margin: 10,
  }
});

export default Body;