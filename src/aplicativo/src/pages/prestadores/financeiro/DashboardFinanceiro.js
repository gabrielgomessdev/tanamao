import React, {
  useMemo,
  useState,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';

import {
  LineChart,
  BarChart,
} from 'react-native-chart-kit';

import { Ionicons } from '@expo/vector-icons';

const screenWidth =
  Dimensions.get('window').width;

export default function DashboardFinanceiro({
  route,
  navigation,
}) {
  const { movimentacoes = [] } =
    route.params || {};

  const meses = [
    {
      label: 'Ano inteiro',
      value: null,
    },
    {
      label: 'Janeiro',
      value: 0,
    },
    {
      label: 'Fevereiro',
      value: 1,
    },
    {
      label: 'Março',
      value: 2,
    },
    {
      label: 'Abril',
      value: 3,
    },
    {
      label: 'Maio',
      value: 4,
    },
    {
      label: 'Junho',
      value: 5,
    },
    {
      label: 'Julho',
      value: 6,
    },
    {
      label: 'Agosto',
      value: 7,
    },
    {
      label: 'Setembro',
      value: 8,
    },
    {
      label: 'Outubro',
      value: 9,
    },
    {
      label: 'Novembro',
      value: 10,
    },
    {
      label: 'Dezembro',
      value: 11,
    },
  ];

  const anos = [
    2024,
    2025,
    2026,
    2027,
  ];

  const [mesSelecionado, setMesSelecionado] =
    useState(null);

  const [anoSelecionado, setAnoSelecionado] =
    useState(
      new Date().getFullYear()
    );

  const [mostrarMeses, setMostrarMeses] =
    useState(false);

  const [mostrarAnos, setMostrarAnos] =
    useState(false);

  const movimentacoesFiltradas =
    useMemo(() => {
      return movimentacoes.filter(
        (item) => {
          if (!item.vencimento)
            return false;

          const data = new Date(
            item.vencimento
          );

          const mesmoAno =
            data.getFullYear() ===
            anoSelecionado;

          if (
            mesSelecionado === null
          ) {
            return mesmoAno;
          }

          return (
            mesmoAno &&
            data.getMonth() ===
              mesSelecionado
          );
        }
      );
    }, [
      movimentacoes,
      mesSelecionado,
      anoSelecionado,
    ]);

  const receber =
    movimentacoesFiltradas
      .filter(
        (item) =>
          item.tipo ===
          'receber'
      )
      .reduce(
        (acc, item) =>
          acc +
          Number(item.valor || 0),
        0
      );

  const pagar =
    movimentacoesFiltradas
      .filter(
        (item) =>
          item.tipo === 'pagar'
      )
      .reduce(
        (acc, item) =>
          acc +
          Number(item.valor || 0),
        0
      );

  const saldo = receber - pagar;

  const lucro =
    receber > 0
      ? (
          (saldo / receber) *
          100
        ).toFixed(0)
      : 0;

  const formatarData = (
    data
  ) => {
    return new Date(
      data
    ).toLocaleDateString(
      'pt-BR',
      {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }
    );
  };

  const nomesMeses = [
    'Jan',
    'Fev',
    'Mar',
    'Abr',
    'Mai',
    'Jun',
    'Jul',
    'Ago',
    'Set',
    'Out',
    'Nov',
    'Dez',
  ];

  const dadosMensais =
    new Array(12).fill(0);

  movimentacoes.forEach(
    (item) => {
      if (!item.vencimento)
        return;

      const data = new Date(
        item.vencimento
      );

      if (
        data.getFullYear() !==
        anoSelecionado
      )
        return;

      const mes =
        data.getMonth();

      const valor = Number(
        item.valor || 0
      );

      if (
        item.tipo ===
        'receber'
      ) {
        dadosMensais[mes] +=
          valor;
      } else {
        dadosMensais[mes] -=
          valor;
      }
    }
  );

  const labelsFiltradas = [];
  const valoresFiltrados = [];

  dadosMensais.forEach(
    (valor, index) => {
      if (valor !== 0) {
        labelsFiltradas.push(
          nomesMeses[index]
        );

        valoresFiltrados.push(
          valor
        );
      }
    }
  );

  const dadosLinha = {
    labels:
      labelsFiltradas.length >
      0
        ? labelsFiltradas
        : ['Sem dados'],

    datasets: [
      {
        data:
          valoresFiltrados.length >
          0
            ? valoresFiltrados
            : [0],
      },
    ],
  };

  const dadosBarra = {
    labels: [
      'Receitas',
      'Despesas',
    ],

    datasets: [
      {
        data: [
          receber,
          pagar,
        ],
      },
    ],
  };

  const chartConfig = {
    backgroundGradientFrom:
      '#FFFFFF',

    backgroundGradientTo:
      '#FFFFFF',

    decimalPlaces: 0,

    color: (opacity = 1) =>
      `rgba(20, 184, 166, ${opacity})`,

    labelColor: (
      opacity = 1
    ) =>
      `rgba(51,65,85,${opacity})`,

    propsForBackgroundLines:
      {
        strokeDasharray: '',
        stroke: '#E2E8F0',
      },

    style: {
      borderRadius: 20,
    },

    propsForDots: {
      r: '5',
      strokeWidth: '2',
      stroke: '#14B8A6',
    },
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() =>
            navigation.goBack()
          }
        >
          <Ionicons
            name="arrow-back"
            size={26}
            color="#FFF"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitulo}>
          Dashboard
        </Text>

        <Ionicons
          name="analytics"
          size={24}
          color="#FFF"
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >
        <View
          style={styles.welcome}
        >
          <Text
            style={
              styles.welcomeTitle
            }
          >
            Resumo Financeiro
          </Text>

          <Text
            style={
              styles.welcomeSub
            }
          >
            Visão geral do seu
            desempenho
          </Text>
        </View>

        <View
          style={
            styles.filtrosContainer
          }
        >
          <View
            style={
              styles.dropdownWrapper
            }
          >
            <TouchableOpacity
              style={
                styles.dropdownButton
              }
              onPress={() =>
                setMostrarMeses(
                  !mostrarMeses
                )
              }
            >
              <Text
                style={
                  styles.dropdownText
                }
              >
                {
                  meses.find(
                    (m) =>
                      m.value ===
                      mesSelecionado
                  )?.label
                }
              </Text>

              <Ionicons
                name="chevron-down"
                size={18}
                color="#334155"
              />
            </TouchableOpacity>

            {mostrarMeses && (
              <View
                style={
                  styles.dropdownList
                }
              >
                {meses.map(
                  (mes) => (
                    <TouchableOpacity
                      key={mes.label}
                      style={
                        styles.dropdownItem
                      }
                      onPress={() => {
                        setMesSelecionado(
                          mes.value
                        );

                        setMostrarMeses(
                          false
                        );
                      }}
                    >
                      <Text>
                        {mes.label}
                      </Text>
                    </TouchableOpacity>
                  )
                )}
              </View>
            )}
          </View>

          <View
            style={
              styles.dropdownWrapper
            }
          >
            <TouchableOpacity
              style={
                styles.dropdownButton
              }
              onPress={() =>
                setMostrarAnos(
                  !mostrarAnos
                )
              }
            >
              <Text
                style={
                  styles.dropdownText
                }
              >
                {anoSelecionado}
              </Text>

              <Ionicons
                name="chevron-down"
                size={18}
                color="#334155"
              />
            </TouchableOpacity>

            {mostrarAnos && (
              <View
                style={
                  styles.dropdownList
                }
              >
                {anos.map((ano) => (
                  <TouchableOpacity
                    key={ano}
                    style={
                      styles.dropdownItem
                    }
                    onPress={() => {
                      setAnoSelecionado(
                        ano
                      );

                      setMostrarAnos(
                        false
                      );
                    }}
                  >
                    <Text>
                      {ano}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        {movimentacoesFiltradas.length ===
          0 && (
          <View
            style={
              styles.emptyContainer
            }
          >
            <Ionicons
              name="bar-chart"
              size={42}
              color="#CBD5E1"
            />

            <Text
              style={
                styles.emptyText
              }
            >
              Nenhuma movimentação
              encontrada
            </Text>
          </View>
        )}

        {movimentacoesFiltradas.length >
          0 && (
          <>
            <View
              style={
                styles.cardsContainer
              }
            >
              <View
                style={[
                  styles.card,
                  styles.receber,
                ]}
              >
                <View
                  style={
                    styles.cardHeader
                  }
                >
                  <Text
                    style={
                      styles.cardTitulo
                    }
                  >
                    Receita
                  </Text>

                  <Ionicons
                    name="trending-up"
                    size={20}
                    color="#16A34A"
                  />
                </View>

                <Text
                  style={
                    styles.cardValor
                  }
                >
                  R${' '}
                  {receber.toFixed(
                    2
                  )}
                </Text>
              </View>

              <View
                style={[
                  styles.card,
                  styles.pagar,
                ]}
              >
                <View
                  style={
                    styles.cardHeader
                  }
                >
                  <Text
                    style={
                      styles.cardTitulo
                    }
                  >
                    Despesas
                  </Text>

                  <Ionicons
                    name="trending-down"
                    size={20}
                    color="#DC2626"
                  />
                </View>

                <Text
                  style={
                    styles.cardValor
                  }
                >
                  R${' '}
                  {pagar.toFixed(2)}
                </Text>
              </View>
            </View>

            <View
              style={
                styles.saldoCard
              }
            >
              <Text
                style={
                  styles.saldoTitulo
                }
              >
                Saldo Atual
              </Text>

              <Text
                style={
                  styles.saldoValor
                }
              >
                R$ {saldo.toFixed(2)}
              </Text>

              <View
                style={
                  styles.lucroContainer
                }
              >
                <Ionicons
                  name="stats-chart"
                  size={18}
                  color="#22C55E"
                />

                <Text
                  style={
                    styles.lucroTexto
                  }
                >
                  Lucro de {lucro}%
                </Text>
              </View>
            </View>

            <Text
              style={
                styles.graficoTitulo
              }
            >
              Evolução Financeira
            </Text>

            <LineChart
              data={dadosLinha}
              width={
                screenWidth - 24
              }
              height={180}
              chartConfig={
                chartConfig
              }
              bezier
              strokeWidth={3}
              style={
                styles.chart
              }
            />

            <Text
              style={
                styles.graficoTitulo
              }
            >
              Fluxo de Caixa
            </Text>

            <BarChart
              data={dadosBarra}
              width={
                screenWidth - 24
              }
              height={170}
              yAxisLabel="R$ "
              chartConfig={
                chartConfig
              }
              fromZero
              showValuesOnTopOfBars
              style={
                styles.chart
              }
            />

            <Text
              style={
                styles.graficoTitulo
              }
            >
              Últimas
              Movimentações
            </Text>

            <View
              style={
                styles.timelineContainer
              }
            >
              {movimentacoesFiltradas
                .slice(0, 5)
                .map(
                  (
                    item,
                    index
                  ) => (
                    <View
                      key={index}
                      style={
                        styles.timelineItem
                      }
                    >
                      <View
                        style={
                          item.tipo ===
                          'receber'
                            ? styles.timelineDot
                            : styles.timelineDotRed
                        }
                      />

                      <View
                        style={
                          styles.timelineCard
                        }
                      >
                        <View
                          style={
                            styles.timelineHeader
                          }
                        >
                          <Text
                            style={
                              styles.timelineTitulo
                            }
                          >
                            {item.nome ||
                              'Movimentação'}
                          </Text>

                          <Text
                            style={
                              item.tipo ===
                              'receber'
                                ? styles.timelineValorReceita
                                : styles.timelineValorDespesa
                            }
                          >
                            R${' '}
                            {Number(
                              item.valor
                            ).toFixed(
                              2
                            )}
                          </Text>
                        </View>

                        <Text
                          style={
                            styles.timelineDescricao
                          }
                        >
                          {formatarData(
                            item.vencimento
                          )}
                        </Text>
                      </View>
                    </View>
                  )
                )}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        '#F8FAFC',
    },

    header: {
      backgroundColor:
        '#093A6B',
      paddingTop: 50,
      paddingBottom: 18,
      paddingHorizontal: 16,
      flexDirection: 'row',
      justifyContent:
        'space-between',
      alignItems: 'center',
      borderBottomLeftRadius: 24,
      borderBottomRightRadius: 24,
    },

    headerTitulo: {
      color: '#FFF',
      fontSize: 20,
      fontWeight: '700',
    },

    welcome: {
      paddingHorizontal: 16,
      marginTop: 24,
      marginBottom: 20,
    },

    welcomeTitle: {
      fontSize: 28,
      fontWeight: '700',
      color: '#0F172A',
    },

    welcomeSub: {
      marginTop: 6,
      color: '#64748B',
    },

    filtrosContainer: {
      flexDirection: 'row',
      justifyContent:
        'space-between',
      paddingHorizontal: 16,
      marginBottom: 20,
      zIndex: 999,
    },

    dropdownWrapper: {
      width: '48%',
    },

    dropdownButton: {
      backgroundColor:
        '#FFFFFF',
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingVertical: 14,
      flexDirection: 'row',
      justifyContent:
        'space-between',
      alignItems: 'center',
      elevation: 3,
    },

    dropdownText: {
      color: '#334155',
      fontWeight: '600',
    },

    dropdownList: {
      backgroundColor:
        '#FFFFFF',
      borderRadius: 16,
      marginTop: 8,
      paddingVertical: 8,
      elevation: 4,
    },

    dropdownItem: {
      paddingVertical: 12,
      paddingHorizontal: 16,
    },

    emptyContainer: {
      backgroundColor:
        '#FFFFFF',
      marginHorizontal: 16,
      padding: 40,
      borderRadius: 24,
      alignItems: 'center',
    },

    emptyText: {
      marginTop: 12,
      color: '#64748B',
      fontSize: 15,
    },

    cardsContainer: {
      flexDirection: 'row',
      justifyContent:
        'space-between',
      paddingHorizontal: 16,
      marginBottom: 24,
    },

    card: {
      width: '48%',
      borderRadius: 24,
      padding: 18,
      elevation: 3,
    },

    receber: {
      backgroundColor:
        '#DCFCE7',
    },

    pagar: {
      backgroundColor:
        '#FEE2E2',
    },

    cardHeader: {
      flexDirection: 'row',
      justifyContent:
        'space-between',
      alignItems: 'center',
    },

    cardTitulo: {
      fontSize: 14,
      color: '#555',
    },

    cardValor: {
      fontSize: 24,
      fontWeight: '700',
      marginTop: 12,
    },

    saldoCard: {
      backgroundColor:
        '#FFFFFF',
      marginHorizontal: 16,
      marginBottom: 24,
      padding: 28,
      borderRadius: 28,
      alignItems: 'center',
      elevation: 4,
    },

    saldoTitulo: {
      fontSize: 16,
      color: '#64748B',
    },

    saldoValor: {
      fontSize: 42,
      fontWeight: '700',
      color: '#14B8A6',
      marginTop: 12,
    },

    lucroContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 14,
    },

    lucroTexto: {
      marginLeft: 6,
      color: '#22C55E',
      fontWeight: '700',
    },

    graficoTitulo: {
      fontSize: 18,
      fontWeight: '700',
      color: '#0F172A',
      marginBottom: 12,
      marginLeft: 16,
    },

    chart: {
      borderRadius: 20,
      alignSelf: 'center',
      marginBottom: 24,
    },

    timelineContainer: {
      paddingHorizontal: 16,
      paddingBottom: 30,
    },

    timelineItem: {
      flexDirection: 'row',
      marginBottom: 16,
    },

    timelineDot: {
      width: 14,
      height: 14,
      borderRadius: 7,
      backgroundColor:
        '#22C55E',
      marginTop: 8,
      marginRight: 12,
    },

    timelineDotRed: {
      width: 14,
      height: 14,
      borderRadius: 7,
      backgroundColor:
        '#EF4444',
      marginTop: 8,
      marginRight: 12,
    },

    timelineCard: {
      flex: 1,
      backgroundColor:
        '#FFFFFF',
      padding: 16,
      borderRadius: 20,
      elevation: 2,
    },

    timelineHeader: {
      flexDirection: 'row',
      justifyContent:
        'space-between',
      alignItems: 'center',
    },

    timelineTitulo: {
      fontWeight: '700',
      fontSize: 15,
      color: '#0F172A',
    },

    timelineValorReceita: {
      color: '#16A34A',
      fontWeight: '700',
    },

    timelineValorDespesa: {
      color: '#DC2626',
      fontWeight: '700',
    },

    timelineDescricao: {
      marginTop: 8,
      color: '#64748B',
      fontSize: 13,
    },
  });