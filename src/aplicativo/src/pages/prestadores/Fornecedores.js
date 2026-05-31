import React, {
    useCallback,
    useState,
} from 'react';

import {
    listarFornecedores,
    cadastrarFornecedor,
    editarFornecedor,
    excluirFornecedor,
} from '../../services/fornecedoresService';

import { useFocusEffect } from '@react-navigation/native';

import {
    StyleSheet,
    View,
    Modal,
    FlatList,
    TouchableOpacity,
    TouchableWithoutFeedback,
    Alert,
    KeyboardAvoidingView,
    ScrollView,
    Platform,
} from 'react-native';

import { Text } from 'react-native-paper';

import { Ionicons } from '@expo/vector-icons';

import { formatarTelefone } from '../../services/utils';

import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system/legacy';

import HomeHeader from '../../components/home/HomeHeader';
import FormInput from '../../components/ui/FormInput';

const Fornecedores = () => {

    const [modalVisible, setModalVisible] =
        useState(false);

    const [editando, setEditando] =
        useState(false);

    const [itemEditando, setItemEditando] =
        useState(null);

    const [nome, setNome] = useState('');
    const [empresa, setEmpresa] =
        useState('');

    const [telefone, setTelefone] =
        useState('');

    const [email, setEmail] =
        useState('');

    const [observacao, setObservacao] =
        useState('');

    const [fornecedores, setFornecedores] =
        useState([]);

    useFocusEffect(
        useCallback(() => {
            carregarFornecedores();
        }, [])
    );

    const [menuAberto, setMenuAberto] =
        useState(false);

    const carregarFornecedores =
        async () => {
            try {

                const dados =
                    await listarFornecedores();

                setFornecedores(dados);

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
                    Relatório de Fornecedores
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
                            <th>Empresa</th>
                            <th>Telefone</th>
                            <th>Email</th>
                            <th>Observação</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${fornecedores.map((item) => `
                            <tr>
                                <td>${item.nome}</td>
                                <td>${item.empresa || '-'}</td>
                                <td>${item.telefone || '-'}</td>
                                <td>${item.email || '-'}</td>
                                <td>${item.observacao || '-'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>

                <div class="footer">
                    ${fornecedores.length}
                    fornecedores exportados.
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
            'Nome,Empresa,Telefone,Email,Observacao\n';

        const rows = fornecedores
            .map(
                (item) =>
                    `"${item.nome}","${item.empresa || '-'}","${item.telefone || '-'}","${item.email || '-'}","${item.observacao || '-'}"`
            )
            .join('\n');

        const csv = header + rows;

        const fileUri =
            FileSystem.documentDirectory +
            'fornecedores.csv';

        try {

            await FileSystem.writeAsStringAsync(
                fileUri,
                csv
            );

            await Sharing.shareAsync(fileUri, {
                mimeType: 'text/csv',
                dialogTitle:
                    'Exportar fornecedores',
                UTI:
                    'public.comma-separated-values-text',
            });

        } catch (error) {

            console.log(error);
        }
    };

    const abrirNovoModal = () => {

        setEditando(false);

        setItemEditando(null);

        setNome('');
        setEmpresa('');
        setTelefone('');
        setEmail('');
        setObservacao('');

        setModalVisible(true);
    };

    const handleEditar = (item) => {

        setEditando(true);

        setItemEditando(item);

        setNome(item.nome || '');

        setEmpresa(item.empresa || '');

        setTelefone(item.telefone || '');

        setEmail(item.email || '');

        setObservacao(
            item.observacao || ''
        );

        setModalVisible(true);
    };

    const handleSalvar = async () => {

        if (!nome.trim()) {

            Alert.alert(
                'Campo obrigatório',
                'Informe o nome do fornecedor.'
            );

            return;
        }

        try {

            const dadosFornecedor = {
                nome,
                empresa,
                telefone,
                email,
                observacao,
            };

            if (editando) {

                await editarFornecedor(
                    itemEditando.id,
                    {
                        ...itemEditando,
                        ...dadosFornecedor,
                    }
                );

            } else {

                await cadastrarFornecedor(
                    dadosFornecedor
                );
            }

            await carregarFornecedores();

            setModalVisible(false);

            Alert.alert(
                'Sucesso',
                editando
                    ? 'Fornecedor atualizado com sucesso.'
                    : 'Fornecedor cadastrado com sucesso.'
            );

        } catch (error) {

            console.log(error);

            Alert.alert(
                'Erro',
                'Não foi possível salvar o fornecedor.'
            );
        }
    };

    const handleExcluir = async (id) => {

        try {

            await excluirFornecedor(id);

            await carregarFornecedores();

            Alert.alert(
                'Sucesso',
                'Fornecedor excluído com sucesso.'
            );

        } catch (error) {

            console.log(error);

            Alert.alert(
                'Erro',
                'Não foi possível excluir o fornecedor.'
            );
        }
    };

    const renderFornecedor = ({ item }) => (

        <View style={styles.card}>

            <View style={styles.cardHeader}>

                <View>
                    <Text style={styles.cardTitle}>
                        {item.nome}
                    </Text>

                    {!!item.empresa && (
                        <Text style={styles.cardSubtitle}>
                            {item.empresa}
                        </Text>
                    )}
                </View>

                <View style={styles.cardActions}>

                    <TouchableOpacity
                        onPress={() =>
                            handleEditar(item)
                        }>
                        <Ionicons
                            name="create-outline"
                            size={22}
                            color="#1976D2"
                        />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() =>
                            handleExcluir(item.id)
                        }>
                        <Ionicons
                            name="trash-outline"
                            size={22}
                            color="#EF4444"
                        />
                    </TouchableOpacity>

                </View>

            </View>

            {!!item.telefone && (
                <Text style={styles.info}>
                    Telefone: {item.telefone}
                </Text>
            )}

            {!!item.email && (
                <Text style={styles.info}>
                    E-mail: {item.email}
                </Text>
            )}

            {!!item.observacao && (
                <Text style={styles.info}>
                    Observação: {item.observacao}
                </Text>
            )}

        </View>
    );

    return (
        <View style={styles.page}>

            <View style={styles.fixedHeader}>

                <View style={styles.headerContent}>
                    <HomeHeader />
                </View>

                <View style={styles.titleContainer}>
                    <Text style={styles.title}>
                        Fornecedores
                    </Text>
                </View>

            </View>

            <View style={styles.container}>

                <View style={styles.actionsExport}>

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
                        Fornecedores cadastrados
                    </Text>

                    <Text style={styles.infoDescription}>
                        {fornecedores.length} fornecedores cadastrados no sistema.
                    </Text>

                </View>

                <View style={styles.actions}>

                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.addButton}
                        onPress={abrirNovoModal}>

                        <Ionicons
                            name="add-circle-outline"
                            size={18}
                            color="#fff"
                        />

                        <Text
                            style={
                                styles.addButtonText
                            }>
                            Adicionar fornecedor
                        </Text>

                    </TouchableOpacity>

                </View>

                <View style={styles.divider} />

                <FlatList
                    data={fornecedores}
                    keyExtractor={(item) =>
                        item.id.toString()
                    }
                    renderItem={renderFornecedor}
                    showsVerticalScrollIndicator={
                        false
                    }
                    contentContainerStyle={{
                        paddingTop: 6,
                        paddingBottom: 14,
                    }}
                    ListFooterComponent={() => (
                        <View style={styles.footer}>

                            <Ionicons
                                name="checkmark-circle-outline"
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
                    ListEmptyComponent={() => (
                        <Text style={styles.emptyText}>
                            Nenhum fornecedor cadastrado.
                        </Text>
                    )}
                />

                <Modal
                    visible={modalVisible}
                    transparent
                    animationType="fade">

                    <TouchableWithoutFeedback
                        onPress={() =>
                            setModalVisible(false)
                        }>

                        <View style={styles.overlay}>

                            <TouchableWithoutFeedback>

                                <KeyboardAvoidingView
                                    behavior={
                                        Platform.OS === 'ios'
                                            ? 'padding'
                                            : 'height'
                                    }
                                    style={styles.keyboardContainer}
                                >
                                    <View style={styles.modalContainer}>
                                        <ScrollView
                                            showsVerticalScrollIndicator={false}
                                            keyboardShouldPersistTaps="handled"
                                            contentContainerStyle={{
                                                paddingBottom: 10,
                                            }}
                                        >

                                            <TouchableOpacity
                                                style={
                                                    styles.closeButton
                                                }
                                                onPress={() =>
                                                    setModalVisible(false)
                                                }>

                                                <Ionicons
                                                    name="close"
                                                    size={22}
                                                    color="#64748B"
                                                />

                                            </TouchableOpacity>

                                            <Text
                                                style={
                                                    styles.modalTitle
                                                }>

                                                {editando
                                                    ? 'Editar fornecedor'
                                                    : 'Adicionar fornecedor'}

                                            </Text>

                                            <Text
                                                style={
                                                    styles.modalSubtitle
                                                }>

                                                Configure um fornecedor para o sistema.

                                            </Text>

                                            <View style={styles.form}>

                                                <FormInput
                                                    label="Nome"
                                                    placeholder="Digite o nome"
                                                    value={nome}
                                                    onChange={setNome}
                                                />

                                                <FormInput
                                                    label="Empresa"
                                                    placeholder="Digite a empresa"
                                                    value={empresa}
                                                    onChange={setEmpresa}
                                                />

                                                <FormInput
                                                    label="Telefone"
                                                    placeholder="(00) 00000-0000"
                                                    value={telefone}
                                                    onChange={(text) =>
                                                        setTelefone(formatarTelefone(text))
                                                    }
                                                />

                                                <FormInput
                                                    label="E-mail"
                                                    placeholder="email@empresa.com"
                                                    value={email}
                                                    onChange={setEmail}
                                                />

                                                <FormInput
                                                    label="Observação"
                                                    placeholder="Informações adicionais"
                                                    value={observacao}
                                                    onChange={setObservacao}
                                                    multiline
                                                    numberOfLines={4}
                                                />

                                            </View>

                                            <TouchableOpacity
                                                style={
                                                    styles.saveButton
                                                }
                                                onPress={
                                                    handleSalvar
                                                }>

                                                <Text
                                                    style={
                                                        styles.saveButtonText
                                                    }>

                                                    {editando
                                                        ? 'Salvar alterações'
                                                        : 'Adicionar fornecedor'}

                                                </Text>

                                            </TouchableOpacity>

                                        </ScrollView>
                                    </View>
                                </KeyboardAvoidingView>

                            </TouchableWithoutFeedback>

                        </View>

                    </TouchableWithoutFeedback>

                </Modal >

            </View >

        </View >
    );
};

export default Fornecedores;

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
        paddingTop: 200,
        paddingHorizontal: 10,
        paddingBottom: 190,
    },

    keyboardContainer: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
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

    actions: {
        alignItems: 'center',
        marginTop: 18,
        marginBottom: 10,
    },

    addButton: {
        width: 230,
        height: 48,
        borderRadius: 14,
        backgroundColor: '#1976D2',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },

    addButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },

    divider: {
        height: 1,
        width: '82%',
        alignSelf: 'center',
        backgroundColor: '#E2E8F0',
        marginTop: 2,
        marginBottom: 6,
    },

    card: {
        backgroundColor: '#fff',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        padding: 16,
        marginBottom: 12,
    },

    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },

    cardTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0F172A',
    },

    cardSubtitle: {
        fontSize: 13,
        color: '#64748B',
        marginTop: 2,
    },

    cardActions: {
        flexDirection: 'row',
        gap: 14,
    },

    info: {
        fontSize: 14,
        color: '#475569',
        marginBottom: 4,
    },

    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingTop: 10,
        paddingBottom: 15,
    },

    footerText: {
        color: '#94A3B8',
        fontSize: 13,
        fontWeight: '600',
    },

    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        color: '#94A3B8',
        fontSize: 14,
    },

    overlay: {
        flex: 1,
        backgroundColor:
            'rgba(15,23,42,0.45)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 18,
    },

    modalContainer: {
        width: '100%',
        maxHeight: '85%',
        backgroundColor: '#fff',
        borderRadius: 28,
        padding: 22,
    },

    closeButton: {
        position: 'absolute',
        top: 14,
        right: 14,
        zIndex: 10,
    },

    modalTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 6,
    },

    modalSubtitle: {
        fontSize: 14,
        color: '#64748B',
        lineHeight: 21,
        marginBottom: 22,
    },

    form: {
        gap: 14,
    },

    saveButton: {
        width: '100%',
        height: 52,
        borderRadius: 16,
        backgroundColor: '#1976D2',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 24,
    },

    saveButtonText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '700',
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
    actionsExport: {
        alignItems: 'center',
        marginTop: 2,
        marginBottom: 10,
    },
});