import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Appbar } from 'react-native-paper';

const Header = ({ title }) => {
  return (
    <View style={styles.title}>
      <Appbar.Header
        style={styles.header}
        theme={{ colors: { primary: '#015C91' } }}>
        <Appbar.BackAction onPress={''}  /> <Text style={styles.text}>Voltar</Text>
        <Appbar.Content title={title} titleStyle={styles.title} />
      </Appbar.Header>
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  text: {
    fontSize: 15,
    color: '#fff'
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    elevation: 0,
  },
});

export default Header;
