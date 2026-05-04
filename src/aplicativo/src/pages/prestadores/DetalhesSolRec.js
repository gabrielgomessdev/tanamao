import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Button, Divider } from 'react-native-paper';
import { useRoute } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';
import Container from '../../components/Container';
import Body from '../../components/Body';

const DetalhesScreen = ({ navigation }) => {
  const route = useRoute();

  const { item } = route.params || {};

  if (!item) {
    return (
      <View>
        <Text>Erro ao carregar dados.</Text>
      </View>
    );
  }

  return (
    <Container>
      <Header />
      <Titulo
        title={
          item.status === 'aceito' || item.status === 'finalizado'
            ? `Ordem de serviço #${item.id}`
            : `Solicitação de serviço #${item.id}`
        }
        iconLeft="arrow-left-box"
        onPressLeft={() => navigation.goBack()}
        iconRight="export-variant"
        onPressRight={() => handleExport()}
      />
      <Body>
        <View style={styles.options}>
          {item.status == 'em análise' && (
            <Button
              style={styles.btnAceitar}
              mode="contained"
              uppercase={false}
              onPress={() => console.log('Pressed')}>
              <MaterialCommunityIcons
                name="receipt-text-check"
                size={15}
                color="#15777E"
                style={styles.icon}
              />
              <Text style={styles.textoBotaoAceitar}>Aceitar</Text>
            </Button>
          )}

          {item.status == 'em análise' && (
            <Button
              style={styles.btnNegociar}
              mode="contained"
              uppercase={false}
              onPress={() => console.log('Pressed')}>
              <MaterialCommunityIcons
                name="handshake"
                size={15}
                color="#0F60A5"
                style={styles.icon}
              />
              <Text style={styles.textoBotaoNegociar}>Negociar</Text>
            </Button>
          )}

          {item.status == 'em análise' && (
            <Button
              style={styles.btnRecusar}
              mode="contained"
              uppercase={false}
              onPress={() => console.log('Pressed')}>
              <MaterialCommunityIcons
                name="close-circle-outline"
                size={15}
                color="#DF4519"
                style={styles.icon}
              />
              <Text style={styles.textoBotaoRecusar}>Recusar</Text>
            </Button>
          )}

          {item.status == 'em análise' && (
            <Divider style={styles.divisor} horizontalInset={true} />
          )}
        </View>

        <ScrollView style={{marginBottom: 50}}>
          <View style={styles.sectionMarker}>
            <Text style={styles.tituloSecao}>{item.status == 'em análise' || item.status == 'recusado' ? "DADOS DA SOLICITAÇÃO" : "DADOS DA ORDEM DE SERVIÇO"}</Text>
          </View>

          <View style={styles.espacoDados}>
            <View style={[styles.coluna, { flex: 0.7 }]}>
              <View style={styles.elemento}>
                <View style={styles.label}>
                  <MaterialCommunityIcons
                    name="receipt-text"
                    size={14}
                    color="black"
                    style={styles.iconDetail}
                  />
                  <Text style={styles.textLabel}>ID:</Text>
                </View>

                <Text style={{ paddingVertical: 5, fontSize: 15 }}>
                  {item.id}
                </Text>
              </View>

              <View style={styles.elemento}>
                <View style={styles.label}>
                  <MaterialCommunityIcons
                    name={item.tipo == 'pedido' ? 'cart' : 'text-box-search'}
                    size={14}
                    color="black"
                    style={styles.iconDetail}
                  />
                  <Text style={styles.textLabel}>Tipo:</Text>
                </View>

                <Text style={{ paddingVertical: 5, fontSize: 15, textTransform: 'capitalize' }}>
                  {item.tipo}
                </Text>
              </View>
            </View>

            <View style={styles.coluna}>
              <View style={styles.elemento}>
                <View style={styles.label}>
                  <MaterialCommunityIcons
                    name="calendar-blank"
                    size={14}
                    color="black"
                    style={styles.iconDetail}
                  />
                  <Text style={styles.textLabel}>Recebimento:</Text>
                </View>
                <Text style={{ paddingVertical: 5, fontSize: 14 }}>
                  {item.data_solicitacao}
                </Text>
              </View>

              <View style={styles.elemento}>
                <View style={styles.label}>
                  <MaterialCommunityIcons
                    name="progress-helper"
                    size={14}
                    color="black"
                    style={styles.iconDetail}
                  />
                  <Text style={styles.textLabel}>Status:</Text>
                </View>
                <Text
                  style={{
                    paddingVertical: 5,
                    fontSize: 14,
                    textTransform: 'capitalize',
                  }}>
                  {item.status}
                </Text>
              </View>
            </View>
          </View>

          {item.observacao !== '' && (
            <View style={[styles.elemento, { marginTop: 10 }]}>
              <View style={styles.label}>
                <MaterialCommunityIcons
                  name="comment-processing"
                  size={14}
                  color="black"
                  style={styles.iconDetail}
                />
                <Text style={styles.textLabel}>Observação:</Text>
              </View>
              <Text style={{ paddingVertical: 5, fontSize: 14 }}>
                {item.observacao}
              </Text>
            </View>
          )}

          <View style={[styles.sectionMarker, { marginTop: 15 }]}>
            <Text style={styles.tituloSecao}>DADOS DO CLIENTE</Text>
          </View>

          <View style={styles.espacoDados}>
            <View style={styles.coluna}>

              <View style={styles.elemento}>
                <View style={styles.label}>
                  <MaterialCommunityIcons
                    name="account"
                    size={14}
                    color="black"
                    style={styles.iconDetail}
                  />
                  <Text style={styles.textLabel}>Nome:</Text>
                </View>
                <Text style={{ paddingVertical: 5, fontSize: 14 }}>
                  {item.id_cliente}
                </Text>
              </View>

              <View style={styles.elemento}>
                <View style={styles.label}>
                  <MaterialCommunityIcons
                    name="phone"
                    size={14}
                    color="black"
                    style={styles.iconDetail}
                  />
                  <Text style={styles.textLabel}>Contato:</Text>
                </View>
                <Text style={{ paddingVertical: 5, fontSize: 14 }}>
                  {item.contato}
                </Text>
              </View>

            </View>
          </View>


          <View style={[styles.sectionMarker, { marginTop: 15 }]}>
            <Text style={styles.tituloSecao}>DADOS DE ENTREGA OU RETIRADA</Text>
          </View>

          
          <View style={styles.espacoDados}>

            <View style={styles.coluna}>

              <View style={styles.elemento}>
                <View style={styles.label}>
                  <MaterialCommunityIcons
                    name={item.modalidade == 'entrega' ? "moped" : "hand-extended"}
                    size={14}
                    color="black"
                    style={styles.iconDetail}
                  />
                  <Text style={styles.textLabel}>Modalidade:</Text>
                </View>
                <Text style={{ paddingVertical: 5, fontSize: 14, textTransform: 'capitalize' }}>
                  {item.modalidade}
                </Text>
              </View>

              <View style={styles.elemento}>
                <View style={styles.label}>
                  <MaterialCommunityIcons
                    name="store-clock"
                    size={14}
                    color="black"
                    style={styles.iconDetail}
                  />
                  <Text style={styles.textLabel}>Prazo:</Text>
                </View>
                <Text style={{ paddingVertical: 5, fontSize: 14 }}>
                  {item.data_atendimento} às {item.horario_entrega_retirada}h
                </Text>
              </View>        

            </View>

            {item.modalidade == 'entrega' && (
              <View style={styles.coluna}>

                <View style={styles.elemento}>
                  <View style={styles.label}>
                    <MaterialCommunityIcons
                      name="currency-brl"
                      size={14}
                      color="black"
                      style={styles.iconDetail}
                    />
                    <Text style={styles.textLabel}>Taxa:</Text>
                  </View>
                  <Text style={{ paddingVertical: 5, fontSize: 14 }}>
                    R$ {item.taxa_entrega.toFixed(2)}
                  </Text>
                </View>

              </View>
            )}           
          </View>

          {item.modalidade == 'entrega' && (
            <View style={[styles.elemento, {marginTop: 5, width: '70%'}]}>
              <View style={styles.label}>
                <MaterialCommunityIcons
                  name="map-marker"
                  size={14}
                  color="black"
                  style={styles.iconDetail}
                />
                <Text style={styles.textLabel}>Endereço:</Text>
              </View>
              <Text style={{ paddingVertical: 5, fontSize: 14 }}>
                {item.endereco_completo}
              </Text>
            </View>
          )}


          <View style={[styles.sectionMarker, { marginTop: 15 }]}>
            <Text style={styles.tituloSecao}>DADOS DO SERVIÇO</Text>
          </View>
          
          <View>Lista dos itens</View>

          <View style={[styles.sectionMarker, {backgroundColor: '#c0e8ea', width: "60%", alignSelf: 'center'}]}>
            <Text>{`Total em itens: R$ ${(item.valor_total - item.taxa_entrega).toFixed(2)}`}</Text>
          </View>





          <View style={[styles.sectionMarker, { marginTop: 15 }]}>
            <Text style={styles.tituloSecao}>DADOS DE PAGAMENTO</Text>
          </View>

            <View style={styles.espacoDados}>
          
              <View style={styles.elemento}>
                <View style={styles.label}>
                  <MaterialCommunityIcons
                    name="store-clock"
                    size={14}
                    color="black"
                    style={styles.iconDetail}
                  />
                  <Text style={styles.textLabel}>Status:</Text>
                </View>
                <Text style={{ paddingVertical: 5, fontSize: 14 }}>
                  {item.status_pagamento}
                </Text>
              </View>

              <View style={styles.elemento}>
                <View style={styles.label}>
                  <MaterialCommunityIcons
                    name="cash-register"
                    size={14}
                    color="black"
                    style={styles.iconDetail}
                  />
                  <Text style={styles.textLabel}>Pagamento:</Text>
                </View>
                <Text style={{ paddingVertical: 5, fontSize: 14 }}>
                  {item.forma_pagamento}
                </Text>
              </View>
            </View>

      </ScrollView>

      </Body>
    </Container>
  );
};

const styles = StyleSheet.create({
  sectionMarker: {
    backgroundColor: '#00A2AD',
    padding: 10,
    alignItems: 'center',
    marginBottom: 10,
    borderRadius: 20,
  },

  tituloSecao: {
    fontWeight: 'bold',
    fontSize: 15,
    color: 'white',
  },

  options: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 20,
    justifyContent: 'space-evenly',
  },

  icon: {
    marginRight: 3,
    marginTop: 3,
  },

  btnAceitar: {
    backgroundColor: '#47D2DC',
    borderRadius: 10,
    margin: 5,
    elevation: 5,
  },

  textoBotaoAceitar: {
    color: '#15777E',
    fontSize: 12,
  },

  btnNegociar: {
    backgroundColor: '#3795E4',
    borderRadius: 10,
    margin: 5,
    elevation: 5,
  },

  textoBotaoNegociar: {
    color: '#0F60A5',
    fontSize: 12,
  },

  btnRecusar: {
    backgroundColor: '#FFA1A1',
    borderRadius: 10,
    margin: 5,
    elevation: 5,
  },

  textoBotaoRecusar: {
    color: '#DF4519',
    fontSize: 12,
  },

  divisor: {
    marginHorizontal: 10,
    marginBottom: 20,
  },

  elemento: {
    flexDirection: 'row',
    marginHorizontal: 5,
    marginBottom: 10,
    alignItems: 'center',
  },

  label: {
    flexDirection: 'row',
    marginRight: 5,
    fontSize: 10,
    alignItems: 'center',
  },

  iconDetail: {
    backgroundColor: '#c0e8ea',
    borderRadius: 15,
    paddingHorizontal: 5,
    paddingVertical: 5,
    alignItems: 'center',
  },

  textLabel: {
    fontWeight: 'bold',
    marginLeft: 5,
    color: '#00A2AD',
  },

  espacoDados: {
    flexDirection: 'row',
    marginTop: 5,
    justifyContent: 'space-between',
  },

  coluna: {
    flex: 1,
    gap: 5,
  },
});

export default DetalhesScreen;