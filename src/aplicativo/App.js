import React, { useState } from 'react';
import { Text } from 'react-native';
import { Provider } from 'react-native-paper';

import MenuInferior from './src/components/Menu';
import Header from './src/components/Header';
import Container from './src/components/Container';

const App = () => {

  return(
    <Provider>
    <Container>
      <Header />
      <MenuInferior />
    </Container>
    </Provider>

  );

}

export default App;