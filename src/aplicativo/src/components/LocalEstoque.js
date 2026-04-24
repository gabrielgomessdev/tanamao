import React, { useState } from 'react';
import {
  StyleSheet,
  FlatList,
  View,
  Modal,
  Pressable,
} from 'react-native';
import { Text, IconButton, List, Button, TextInput } from 'react-native-paper';

const LocalEstoque = ({ visible, onDismiss }) => {
  const [modalAddVisible, setModalAddVisible] = useState(false);

  const [nome, setNome] = useState('');
  const [endereco, setEndereco] = useState('');
  const [observacao, setObservacao] = useState('');

  const handleAdd = () => {
    console.log({ nome, endereco, observacao });

    setNome('');
    setEndereco('');
    setObservacao('');
    setModalAddVisible(false);
  };

  const locais = [
    { id: 2, nome: 'Online', estoque: 1145 },
    { id: 1, nome: 'Loja - Centro', estoque: 254 },
    { id: 4, nome: 'Não definido', estoque: 6 },
    { id: 3, nome: 'CD - Contagem', estoque: 0 },
  ];

  const renderItem = ({ item }) => (
    <List.Item
      title={item.nome}
      titleStyle={{ color: '#000' }}
      description={
        'Produtos em estoque: ' + item.estoque.toLocaleString('pt-BR')
      }
      descriptionStyle={{ color: '#555' }}
      left={() => <IconButton icon="map-marker" color="#000" size={20} />}
      right={() => (
        <View style={{ flexDirection: 'row' }}>
          <IconButton icon="pencil" color="#000" size={20} />
          {item.estoque === 0 && (
            <IconButton icon="delete" color="#000" size={20} />
          )}
        </View>
      )}
    />
  );

  return (
    <>
      {/* MODAL PRINCIPAL */}
      <Modal visible={visible} transparent animationType="fade">
        
        <Pressable style={styles.overlay} onPress={onDismiss}>

          <Pressable style={styles.modalContainer} onPress={() => {}}>

            <IconButton
              icon="close"
              size={26}
              color="#000"
              onPress={onDismiss}
              style={styles.botaoFechar}
            />

            <Text style={styles.titulo}>Locais de Estoque</Text>

            <Text style={styles.texto}>
              Aqui você pode gerenciar os locais onde seus produtos estão armazenados:
            </Text>

            <View style={{ flex: 1, marginTop: 10 }}>
              <FlatList
                data={locais}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                ItemSeparatorComponent={() => (
                  <View style={styles.separator} />
                )}
                keyboardShouldPersistTaps="handled"
              />
            </View>

            <Button
              style={styles.add}
              icon="plus-circle"
              textColor="#000"
              onPress={() => setModalAddVisible(true)}
            >
              Adicionar
            </Button>

          </Pressable>

        </Pressable>
      </Modal>

      {/* MODAL ADICIONAR */}
      <Modal visible={modalAddVisible} transparent animationType="fade">
        
        <Pressable style={styles.overlay} onPress={() => setModalAddVisible(false)}>

          <Pressable style={styles.modalContainer} onPress={() => {}}>

            <IconButton
              icon="close"
              size={26}
              color="#000"
              onPress={() => setModalAddVisible(false)}
              style={styles.botaoFechar}
            />

            <Text style={styles.titulo}>Adicionar local</Text>

            <TextInput
              label="Nome do estoque"
              value={nome}
              onChangeText={setNome}
              mode="contained"
              style={styles.input}
              theme={{ colors: { primary: '#000' } }}
            />

            <TextInput
              label="Endereço"
              value={endereco}
              onChangeText={setEndereco}
              mode="contained"
              style={styles.input}
              theme={{ colors: { primary: '#000' } }}
            />

            <TextInput
              label="Observação"
              value={observacao}
              onChangeText={setObservacao}
              mode="contained"
              multiline
              numberOfLines={2}
              style={styles.input}
              theme={{ colors: { primary: '#000' } }}
            />

            <Button
              mode="contained"
              onPress={handleAdd}
              style={styles.botaoAdicionar}
            >
              Adicionar
            </Button>

          </Pressable>

        </Pressable>
      </Modal>
    </>
  );
};

export default LocalEstoque;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContainer: {
    width: '90%',
    height: '80%', 
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
  },

  separator: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 10,
  },

  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
  },

  texto: {
    fontSize: 14,
    color: '#555',
  },

  botaoFechar: {
    position: 'absolute',
    top: 0,
    right: 0,
  },

  add: {
    marginTop: 10,
    backgroundColor: '#ccc',
    borderRadius: 14,
    alignSelf: 'center',
  },

  input: {
    marginTop: 10,
    backgroundColor: '#eee',
  },

  botaoAdicionar: {
    backgroundColor: '#ccc',
    marginTop: 15,
    borderRadius: 10,
  },
});