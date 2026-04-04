import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { IconButton } from 'react-native-paper';

const Navbar = () => {
  const [active, setActive] = useState('home');

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setActive('home')} style={styles.btn}>
        <IconButton icon="home" />
        <Text style={active === 'home' ? styles.active : styles.text}>
          Home
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setActive('search')} style={styles.btn}>
        <IconButton icon="magnify" />
        <Text style={active === 'search' ? styles.active : styles.text}>
          Buscar
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setActive('novo')} style={styles.btn}>
        <IconButton icon="plus-circle" size={40} />
        <Text style={styles.text}></Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setActive('notificacoes')}
        style={styles.btn}>
        <IconButton icon="bell" />
        <Text style={active === 'notificacoes' ? styles.active : styles.text}>
          Notificações
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setActive('perfil')} style={styles.btn}>
        <IconButton icon="account" />
        <Text style={active === 'perfil' ? styles.active : styles.text}>
          Perfil
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: 11,
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },

  btn: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  text: {
    fontSize: 12,
    marginTop: 1,
  },

  active: {
    fontSize: 11,
    fontWeight: 'bold',
    marginTop: 2,
  },
});

export default Navbar;
