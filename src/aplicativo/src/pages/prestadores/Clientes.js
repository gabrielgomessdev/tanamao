import React, {
    useCallback,
    useState,
} from 'react';

import {
    useFocusEffect,
} from '@react-navigation/native';

import {
    StyleSheet,
    View,
    FlatList,
    TouchableOpacity,
} from 'react-native';

import { Text } from 'react-native-paper';

import { Ionicons } from '@expo/vector-icons';

import HomeHeader from '../../components/home/HomeHeader';

import AsyncStorage from '@react-native-async-storage/async-storage';

import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system/legacy';

import {
    listarClientesPrestador,
} from '../../services/clientePrestadorService';

const Clientes = () => {

    const [clientes, setClientes] =
        useState([]);

    useFocusEffect(
        useCallback(() => {
            carregarClientes();
        }, [])
    );

    const [menuAberto, setMenuAberto] =
        useState(false);

    const carregarClientes = async () => {

        try {

            const userStorage =
                await AsyncStorage.getItem(
                    '@usuario'
                );

            const userLogado =
                userStorage
                    ? JSON.parse(userStorage)
                    : null;

            if (!userLogado) {
                return;
            }

            const dados =
                await listarClientesPrestador(
                    userLogado.id
                );

            setClientes(dados);

        } catch (error) {

            console.log(error);
        }
    };

    const logoHTML =
        `https://lh3.googleusercontent.com/u/0/d/1wkGn8V9oXp8SIUqOSj3imrB5MPTgDrp5`;

    const exportarPDF = async () => {

        const html = `
        <html>
            <head>
                <meta charset="UTF-8" />

                <style>
                    body {
                        font-family: Arial;
                        padding: 24px;
                        color: #1E293B;
                    }

                    .logo-area {
                        width: 100%;
                        text-align: center;
                        margin-bottom: 10px;
                    }

                    .logo {
                        width: 320px;
                        height: auto;
                    }

                    h1 {
                        text-align: center;
                        color: #1976D2;
                        margin-bottom: 5px;
                    }

                    .subtitle {
                        text-align: center;
                        color: #64748B;
                        margin-bottom: 24px;
                        font-size: 13px;
                    }

                    table {
                        width: 100%;
                        border-collapse: collapse;
                    }

                    th {
                        background: #1976D2;
                        color: #fff;
                        padding: 12px;
                        text-align: left;
                        font-size: 13px;
                    }

                    td {
                        padding: 12px;
                        border-bottom: 1px solid #E2E8F0;
                        font-size: 12px;
                    }

                    .footer {
                        margin-top: 22px;
                        text-align: center;
                        color: #64748B;
                        font-size: 11px;
                    }
                </style>
            </head>

            <body>

                <div class="logo-area">
                    <img
                        src="${logoHTML}"
                        class="logo"
                    />
                </div>

                <h1>
                    Relatório de Clientes
                </h1>

                <div class="subtitle">
                    Relatório gerado em
                    ${new Date().toLocaleDateString('pt-BR')}
                    às
                    ${new Date().toLocaleTimeString('pt-BR')}
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Email</th>
                            <th>Telefone</th>
                            <th>Serviço</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${clientes.map((item) => `
                            <tr>
                                <td>${item.nome}</td>
                                <td>${item.email}</td>
                                <td>${item.telefone || '-'}</td>
                                <td>${item.servico || '-'}</td>
                                <td>${item.status || '-'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>

                <div class="footer">
                    ${clientes.length}
                    clientes exportados.
                </div>

            </body>
        </html>
    `;

        try {

            const { uri } =
                await Print.printToFileAsync({
                    html,
                });

            await Sharing.shareAsync(uri, {
                mimeType: 'application/pdf',
                UTI: '.pdf',
            });

        } catch (error) {

            console.log(error);
        }
    };

    const exportarCSV = async () => {

        const header =
            'Nome,Email,Telefone,Servico,Status\n';

        const rows = clientes
            .map(
                (item) =>
                    `"${item.nome}","${item.email}","${item.telefone || '-'}","${item.servico || '-'}","${item.status || '-'}"`
            )
            .join('\n');

        const csv = header + rows;

        const fileUri =
            FileSystem.documentDirectory +
            'clientes.csv';

        try {

            await FileSystem.writeAsStringAsync(
                fileUri,
                csv
            );

            await Sharing.shareAsync(fileUri, {
                mimeType: 'text/csv',
                dialogTitle:
                    'Exportar clientes',
                UTI:
                    'public.comma-separated-values-text',
            });

        } catch (error) {

            console.log(error);
        }
    };

    const renderCliente = ({
        item,
    }) => (
        <View style={styles.card}>

            <View style={styles.cardHeader}>

                <View style={styles.avatar}>
                    <Ionicons
                        name="person"
                        size={22}
                        color="#fff"
                    />
                </View>

                <View style={{ flex: 1 }}>
                    <Text style={styles.nome}>
                        {item.nome}
                    </Text>

                    <Text style={styles.email}>
                        {item.email}
                    </Text>
                </View>

            </View>

            <View style={styles.infoRow}>

                <Ionicons
                    name="call-outline"
                    size={16}
                    color="#64748B"
                />

                <Text style={styles.infoText}>
                    {item.telefone ||
                        'Não informado'}
                </Text>

            </View>

            <View style={styles.infoRow}>

                <Ionicons
                    name="briefcase-outline"
                    size={16}
                    color="#64748B"
                />

                <Text style={styles.infoText}>
                    {item.servico}
                </Text>

            </View>

            <View style={styles.statusContainer}>

                <Text style={styles.status}>
                    {item.status}
                </Text>

            </View>

        </View>
    );

    return (
        <View style={styles.page}>

            <View style={styles.fixedHeader}>

                <View style={styles.headerContent}>
                    <HomeHeader />
                </View>

                <View
                    style={styles.titleContainer}>
                    <Text style={styles.title}>
                        Clientes
                    </Text>
                </View>

            </View>

            <View style={styles.container}>

                <View style={styles.actions}>

                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.exportButton}
                        onPress={() =>
                            setMenuAberto(!menuAberto)
                        }>

                        <Ionicons
                            name="download-outline"
                            size={18}
                            color="#1976D2"
                        />

                        <Text style={styles.exportButtonText}>
                            Exportar
                        </Text>

                    </TouchableOpacity>

                </View>

                {menuAberto && (

                    <View style={styles.menu}>

                        <TouchableOpacity
                            style={styles.menuItemContainer}
                            onPress={() => {
                                setMenuAberto(false);
                                exportarPDF();
                            }}>

                            <Ionicons
                                name="document-text-outline"
                                size={18}
                                color="#374151"
                            />

                            <Text style={styles.menuItem}>
                                Exportar PDF
                            </Text>

                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.menuItemContainer}
                            onPress={() => {
                                setMenuAberto(false);
                                exportarCSV();
                            }}>

                            <Ionicons
                                name="grid-outline"
                                size={18}
                                color="#374151"
                            />

                            <Text style={styles.menuItem}>
                                Exportar CSV
                            </Text>

                        </TouchableOpacity>

                    </View>

                )}

                <View style={styles.infoCard}>

                    <Text style={styles.infoTitle}>
                        Clientes recentes
                    </Text>

                    <Text
                        style={
                            styles.infoDescription
                        }>
                        {clientes.length} clientes
                        encontrados.
                    </Text>

                </View>

                

                <View style={styles.divider} />

                <FlatList
                    data={clientes}
                    keyExtractor={(item) =>
                        item.id.toString()
                    }
                    renderItem={renderCliente}
                    showsVerticalScrollIndicator={
                        false
                    }
                    contentContainerStyle={{
                        paddingTop: 8,
                        paddingBottom: 120,
                    }}
                    ListEmptyComponent={() => (
                        <Text style={styles.emptyText}>
                            Nenhum cliente encontrado.
                        </Text>
                    )}
                    ListFooterComponent={() => (
                        <View style={styles.footer}>
                            <Ionicons
                                name="people-outline"
                                size={18}
                                color="#94A3B8"
                            />

                            <Text
                                style={
                                    styles.footerText
                                }>
                                Fim da lista
                            </Text>
                        </View>
                    )}
                />

            </View>

        </View>
    );
};

export default Clientes;

const styles = StyleSheet.create({

    page: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },

    fixedHeader: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 999,
        backgroundColor: '#FFFFFF',
    },

    headerContent: {
        paddingHorizontal: 24,
        paddingTop: 42,
        paddingBottom: 12,
        backgroundColor: '#FFFFFF',
    },

    titleContainer: {
        width: '100%',
        backgroundColor: '#00A2AD',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
    },

    title: {
        color: '#FFFFFF',
        fontSize: 22,
        fontWeight: 'bold',
    },

    container: {
        flex: 1,
        paddingTop: 220,
        paddingHorizontal: 10,
    },

    infoCard: {
        backgroundColor: '#F8FAFC',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#DCE5F0',
        padding: 18,
        marginTop: 5,
    },

    infoTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#1D1D1D',
        marginBottom: 4,
    },

    infoDescription: {
        fontSize: 14,
        color: '#64748B',
        lineHeight: 21,
    },

    divider: {
        height: 1,
        width: '82%',
        alignSelf: 'center',
        backgroundColor: '#E2E8F0',
        marginTop: 12,
        marginBottom: 8,
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        padding: 16,
        marginBottom: 12,
    },

    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 14,
    },

    avatar: {
        width: 48,
        height: 48,
        borderRadius: 50,
        backgroundColor: '#1976D2',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },

    nome: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0F172A',
    },

    email: {
        fontSize: 13,
        color: '#64748B',
        marginTop: 2,
    },

    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        gap: 8,
    },

    infoText: {
        fontSize: 14,
        color: '#334155',
    },

    statusContainer: {
        marginTop: 10,
        alignSelf: 'flex-start',
        backgroundColor: '#EFF6FF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 999,
    },

    status: {
        color: '#1976D2',
        fontSize: 12,
        fontWeight: '700',
    },

    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        color: '#94A3B8',
        fontSize: 14,
    },

    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingTop: 10,
        paddingBottom: 20,
    },

    footerText: {
        color: '#94A3B8',
        fontSize: 13,
        fontWeight: '600',
    },
    actions: {
        alignItems: 'center',
        marginTop: 2,
        marginBottom: 10,
    },

    exportButton: {
        width: 160,
        height: 48,
        borderRadius: 14,
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#DCE5F0',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },

    exportButtonText: {
        color: '#1976D2',
        fontSize: 14,
        fontWeight: 'bold',
    },

    menu: {
        position: 'absolute',
        top: 315,
        right: 18,
        backgroundColor: '#fff',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        elevation: 6,
        zIndex: 999,
        minWidth: 220,
        overflow: 'hidden',
    },

    menuItemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 14,
        paddingVertical: 14,
    },

    menuItem: {
        fontSize: 14,
        color: '#1F2937',
    },
});