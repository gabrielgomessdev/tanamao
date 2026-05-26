import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView,
  Modal,
  Image,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Titulo from '../../components/Titulo';
import Header from '../../components/Header';
import * as ImagePicker from 'expo-image-picker';
import { cadastrarServico, cadastrarProduto } from '../../services/servicoProdutoService';

function Checkbox({ label, value, onToggle }) {
  return (
    <TouchableOpacity style={styles.checkboxRow} onPress={onToggle}>
      <Ionicons
        name={value ? 'checkbox-outline' : 'square-outline'}
        size={22}
        color="#333"
      />
      <Text style={styles.checkboxLabel}>{label}</Text>
    </TouchableOpacity>
  );
}
const CATEGORIAS_SERVICO = ['Diarista', 'Eletricista', 'Encanador', 'Pintor', 'Pedreiro', 'Montador de móveis', 'Assistência técnica', 'Desentupidor', 'Manicure', 'Cabeleireiro', 'Maquiagem', 'Designer gráfico', 'Desenvolvimento web', 'Edição de vídeo', 'Aulas particulares', 'Consultoria', 'Outros'];
const CATEGORIAS_PRODUTO = ['Eletrônicos e Tecnologia', 'Eletrodomésticos e Eletroportáteis', 'Casa,Móveis e Decoração', 'Moda, Calçados e Acessórios', 'Saúde e Beleza', 'Alimentos e Bebidas', 'Ferramentas, Jardim e Construção', 'Esportes e Lazer', 'Cultura, Entretenimento e Papelaria', 'Automotivo e Peças', 'Bebês e Crianças', 'Pet Shop', 'Outros'];
const ESTADOS_PRODUTO = ['Novo', 'Seminovo', 'Usado', 'Danificado'];
const HORAS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINUTOS = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));
function ScrollPicker({ data, selectedValue, onValueChange, label }) {
  const ITEM_HEIGHT = 44;
  const ref = useRef(null);
  const getIndex = (val) => {
    const i = data.indexOf(val);
    return i >= 0 ? i : 0;
  };
  const handleMomentumEnd = (e) => {
    const offsetY = e.nativeEvent.contentOffset.y;
    const index = Math.round(offsetY / ITEM_HEIGHT);
    const clamped = Math.max(0, Math.min(index, data.length - 1));
    onValueChange(data[clamped]);
  };
  return (
    <View style={pickerStyles.col}>
      <Text style={pickerStyles.label}>{label}</Text>
      <View style={pickerStyles.scrollContainer}>
        <View style={pickerStyles.selectorLine} pointerEvents="none" />
        <View style={[pickerStyles.selectorLine, { top: ITEM_HEIGHT * 2 }]} pointerEvents="none" />
        <FlatList
          ref={ref}
          data={data}
          keyExtractor={(item) => item}
          showsVerticalScrollIndicator={false}
          snapToInterval={ITEM_HEIGHT}
          decelerationRate="fast"
          onMomentumScrollEnd={handleMomentumEnd}
          getItemLayout={(_, index) => ({
            length: ITEM_HEIGHT,
            offset: ITEM_HEIGHT * index,
            index,
          })}
          initialScrollIndex={getIndex(selectedValue)}
          contentContainerStyle={{ paddingVertical: ITEM_HEIGHT }}
          renderItem={({ item }) => (
            <View style={[pickerStyles.item, { height: ITEM_HEIGHT }]}>
              <Text
                style={[
                  pickerStyles.itemText,
                  item === selectedValue && pickerStyles.itemTextSelected,
                ]}
              >
                {item}
              </Text>
            </View>
          )}
        />
      </View>
    </View>
  );
}
const pickerStyles = StyleSheet.create({
  col: {
    flex: 1,
    alignItems: 'center',
  },
  label: {
    fontSize: 13,
    color: '#555',
    marginBottom: 6,
    fontWeight: '600',
  },
  scrollContainer: {
    height: 132,
    width: '100%',
    overflow: 'hidden',
    position: 'relative',
  },
  selectorLine: {
    position: 'absolute',
    top: 44,
    left: 0,
    right: 0,
    height: 44,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#999',
    zIndex: 1,
  },
  item: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemText: {
    fontSize: 22,
    color: '#aaa',
  },
  itemTextSelected: {
    color: '#111',
    fontWeight: '700',
  },
});
function formatarPreco(raw) {
  const digits = raw.replace(/\D/g, '');
  if (!digits || digits === '0') return '';
  const num = parseInt(digits, 10);
  const reais = Math.floor(num / 100);
  const centavos = num % 100;
  return `R$ ${reais.toLocaleString('pt-BR')},${String(centavos).padStart(2, '0')}`;
}
export default function CadastroServicoProduto() {
  const [nome, setNome] = useState('');
  const [categoriaServicoSelecionada, setCategoriaServicoSelecionada] = useState('');
  const [categoriaProdutoSelecionada, setCategoriaProdutoSelecionada] = useState('');
  const [modalCategoriaVisivel, setModalCategoriaVisivel] = useState(false);
  const [tipo, setTipo] = useState(null); 
  const categoriaSelecionada = tipo === 'produto' ? categoriaProdutoSelecionada : categoriaServicoSelecionada;
  const categoriaLabel = tipo === 'produto' ? 'Categoria de produto' : 'Categoria de serviço';
  const categoriasDisponiveis = tipo === 'produto' ? CATEGORIAS_PRODUTO : CATEGORIAS_SERVICO;
  const [descricao, setDescricao] = useState('');
  const [precoRaw, setPrecoRaw] = useState('');
  const [modalDuracaoVisivel, setModalDuracaoVisivel] = useState(false);
  const [horas, setHoras] = useState('00');
  const [minutos, setMinutos] = useState('00');
  const [estadoProduto, setEstadoProduto] = useState('');
  const [modalEstadoVisivel, setModalEstadoVisivel] = useState(false);
  const [precoFixo, setPrecoFixo] = useState(false);
  const [orcamento, setOrcamento] = useState(false);
  const [atendPresencial, setAtendPresencial] = useState(false);
  const [atendOnline, setAtendOnline] = useState(false);
  const [atendDomiciliar, setAtendDomiciliar] = useState(false);
  const [disponivelVenda, setDisponivelVenda] = useState(false);
  const [quantidade, setQuantidade] = useState('1');
  const [imagem, setImagem] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const duracaoTexto = horas === '00' && minutos === '00'
    ? 'Duracao'
    : `${horas}h ${minutos}min`;
  const duracaoMinutos = parseInt(horas, 10) * 60 + parseInt(minutos, 10);
  const precoDecimal = precoRaw ? parseInt(precoRaw, 10) / 100 : 0;
  const handleSelecionarTipo = (valor) => {
    setTipo(prev => (prev === valor ? null : valor));
    if (valor === 'servico') {
      setEstadoProduto('');
      setQuantidade('1');
    }
    if (valor === 'produto') {
      setHoras('00');
      setMinutos('00');
      setAtendPresencial(false);
      setAtendOnline(false);
      setAtendDomiciliar(false);
    }
  };

  const handleSelecionarCategoria = (item) => {
    if (tipo === 'produto') {
      setCategoriaProdutoSelecionada(item);
    } else {
      setCategoriaServicoSelecionada(item);
    }
    setModalCategoriaVisivel(false);
  };
  const handleSelecionarPrecoFixo = () => {
    setPrecoFixo(prev => {
      const novo = !prev;
      if (novo) setOrcamento(false);
      return novo;
    });
  };
  const handleSelecionarOrcamento = () => {
    setOrcamento(prev => {
      const novo = !prev;
      if (novo) {
        setPrecoRaw('');
        setPrecoFixo(false);
      }
      return novo;
    });
  };
  const handlePrecoChange = (text) => {
    const digits = text.replace(/\D/g, '');
    setPrecoRaw(digits);
  };
  const precoExibido = precoRaw ? formatarPreco(precoRaw) : '';
  const handleAdicionarImagem = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissao negada', 'E necessario permitir o acesso a galeria.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) {
      const uri = result.assets[0].uri;
      const lower = uri.toLowerCase();
      if (!lower.endsWith('.jpg') && !lower.endsWith('.jpeg') && !lower.endsWith('.png')) {
        Alert.alert('Formato invalido', 'Apenas imagens JPG ou PNG sao permitidas.');
        return;
      }
      setImagem(uri);
    }
  };
  const handleCadastrar = async () => {
    if (isSubmitting) return;
    if (!nome || !tipo) {
      Alert.alert('Erro', 'Preencha o nome e selecione o tipo.');
      return;
    }
    if (tipo && !categoriaSelecionada) {
      Alert.alert('Erro', `Selecione uma categoria de ${tipo === 'produto' ? 'produto' : 'serviço'}.`);
      return;
    }
    if (precoFixo && !precoRaw) {
      Alert.alert('Erro', 'Informe o preco.');
      return;
    }
    if (tipo === 'produto') {
      if (!estadoProduto) {
        Alert.alert('Erro', 'Selecione o estado do produto.');
        return;
      }
      if (!quantidade || parseInt(quantidade, 10) <= 0) {
        Alert.alert('Erro', 'Informe a quantidade do produto.');
        return;
      }
    }
    if (tipo === 'servico' && !atendPresencial && !atendOnline && !atendDomiciliar) {
      Alert.alert('Erro', 'Selecione pelo menos uma modalidade de atendimento.');
      return;
    }

    setIsSubmitting(true);

    try {
      if (tipo === 'servico') {
        await cadastrarServico({
          nome,
          descricao,
          ramo: categoriaSelecionada,
          preco_base: precoDecimal,
          prazo_alteracao: 0,
          disponivel: true,
          duracao_atendimento: duracaoMinutos,
          modalidade_presencial: atendPresencial,
          modalidade_online: atendOnline,
          modalidade_domiciliar: atendDomiciliar,
          imagem,
          disponivel_venda: disponivelVenda,
        });
      } else {
        await cadastrarProduto({
          nome,
          descricao,
          categoria: categoriaSelecionada,
          preco: precoDecimal,
          quantidade: parseInt(quantidade, 10),
          estoque: parseInt(quantidade, 10),
          disponivel: disponivelVenda,
          estado: estadoProduto,
          imagem,
          prazo_alteracao: 0,
        });
      }

      Alert.alert('Sucesso', `"${nome}" cadastrado com sucesso!`);
      setNome('');
      setCategoriaServicoSelecionada('');
      setCategoriaProdutoSelecionada('');
      setTipo(null);
      setDescricao('');
      setPrecoRaw('');
      setHoras('00');
      setMinutos('00');
      setEstadoProduto('');
      setPrecoFixo(false);
      setOrcamento(false);
      setAtendPresencial(false);
      setAtendOnline(false);
      setAtendDomiciliar(false);
      setDisponivelVenda(false);
      setImagem(null);
      setQuantidade('1');
    } catch (error) {
      Alert.alert('Erro', error.message || 'Não foi possível cadastrar.');
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <SafeAreaView style={styles.safeArea}>
    <Header />
      <Titulo title="Cadastro de Produtos e Serviços" />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Informacoes basicas</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Nome do Servico/Produto"
              placeholderTextColor="#444"
              value={nome}
              onChangeText={setNome}
            />
          </View>
          <View style={styles.linhaDouble}>
            <TouchableOpacity
              style={[styles.tipoBtn, tipo === 'servico' && styles.tipoBtnAtivo]}
              onPress={() => handleSelecionarTipo('servico')}
            >
              <Ionicons
                name={tipo === 'servico' ? 'checkbox-outline' : 'square-outline'}
                size={20}
                color="#333"
              />
              <Text style={styles.tipoBtnTexto}>Servico</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tipoBtn, tipo === 'produto' && styles.tipoBtnAtivo]}
              onPress={() => handleSelecionarTipo('produto')}
            >
              <Ionicons
                name={tipo === 'produto' ? 'checkbox-outline' : 'square-outline'}
                size={20}
                color="#333"
              />
              <Text style={styles.tipoBtnTexto}>Produto</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Descricao</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Descreva o servico ou produto..."
            placeholderTextColor="#777"
            value={descricao}
            onChangeText={setDescricao}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>
        {tipo && (
          <View style={styles.secao}>
            <Text style={styles.secaoTitulo}>{categoriaLabel}</Text>
            <TouchableOpacity
              style={styles.inputRow}
              onPress={() => setModalCategoriaVisivel(true)}
            >
              <Text style={[
                styles.inputFakeText,
                !categoriaSelecionada && styles.placeholderColor,
              ]}>
                {categoriaSelecionada || 'Selecionar categoria'}
              </Text>
              <Ionicons name="chevron-down-outline" size={16} color="#444" />
            </TouchableOpacity>
          </View>
        )}
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Dados Gerais</Text>
          <View style={[styles.linhaDouble, { marginBottom: 10 }]}> 
            <TouchableOpacity
              style={[styles.tipoBtn, precoFixo && styles.tipoBtnAtivo]}
              onPress={handleSelecionarPrecoFixo}
            >
              <Ionicons
                name={precoFixo ? 'checkbox-outline' : 'square-outline'}
                size={20}
                color="#333"
              />
              <Text style={styles.tipoBtnTexto}>Preço fixo</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tipoBtn, orcamento && styles.tipoBtnAtivo]}
              onPress={handleSelecionarOrcamento}
            >
              <Ionicons
                name={orcamento ? 'checkbox-outline' : 'square-outline'}
                size={20}
                color="#333"
              />
              <Text style={styles.tipoBtnTexto}>Orçamento</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.linhaDouble}>
            <View style={[styles.inputRow, styles.inputHalf, (!precoFixo || orcamento) && styles.inputRowDesabilitado]}>
              <TextInput
                style={styles.input}
                placeholder="R$ 0,00"
                placeholderTextColor="#444"
                value={precoExibido}
                onChangeText={handlePrecoChange}
                keyboardType="numeric"
                editable={precoFixo && !orcamento}
              />
            </View>
            <TouchableOpacity
              style={[
                styles.inputRow,
                styles.inputHalf,
                tipo !== 'servico' && styles.inputRowDesabilitado,
              ]}
              onPress={() => { if (tipo === 'servico') setModalDuracaoVisivel(true); }}
              activeOpacity={tipo === 'servico' ? 0.7 : 1}
            >
              <Text style={[
                styles.inputFakeText,
                duracaoTexto === 'Duracao' && styles.placeholderColor,
                tipo !== 'servico' && styles.textoDesabilitado,
              ]}>
                {duracaoTexto}
              </Text>
              <Ionicons name="time-outline" size={16} color={tipo === 'servico' ? '#444' : '#aaa'} />
            </TouchableOpacity>
          </View>
          {tipo === 'produto' && (
            <View style={[styles.inputRow, { width: '100%', marginBottom: 10 }]}> 
              <TextInput
                style={styles.input}
                placeholder="Quantidade"
                placeholderTextColor="#444"
                value={quantidade}
                onChangeText={(text) => setQuantidade(text.replace(/\D/g, ''))}
                keyboardType="numeric"
              />
            </View>
          )}
          <TouchableOpacity
            style={[styles.inputRow, tipo !== 'produto' && styles.inputRowDesabilitado]}
            onPress={() => { if (tipo === 'produto') setModalEstadoVisivel(true); }}
            activeOpacity={tipo === 'produto' ? 0.7 : 1}
          >
            <Text style={[
              styles.inputFakeText,
              !estadoProduto && styles.placeholderColor,
              tipo !== 'produto' && styles.textoDesabilitado,
            ]}>
              {estadoProduto || 'Estado'}
            </Text>
            <Ionicons name="chevron-down-outline" size={16} color={tipo === 'produto' ? '#444' : '#aaa'} />
          </TouchableOpacity>
        </View>
        {tipo === 'servico' && (
          <View style={styles.secao}>
            <Text style={styles.secaoTitulo}>Atendimento</Text>
            <Checkbox label="Presencial" value={atendPresencial} onToggle={() => setAtendPresencial(p => !p)} />
            <Checkbox label="Online" value={atendOnline} onToggle={() => setAtendOnline(p => !p)} />
            <Checkbox label="Domiciliar" value={atendDomiciliar} onToggle={() => setAtendDomiciliar(p => !p)} />
          </View>
        )}
        <View style={styles.linhaDouble}>
          <TouchableOpacity style={styles.imagemBtn} onPress={handleAdicionarImagem}>
            {imagem ? (
              <Image source={{ uri: imagem }} style={styles.imagemPreview} />
            ) : (
              <>
                <Ionicons name="image-outline" size={40} color="#555" />
                <Text style={styles.imagemTexto}>Adicionar{'\n'}imagem</Text>
                <Text style={styles.imagemFormato}>PNG ou JPG</Text>
              </>
            )}
          </TouchableOpacity>
          <View style={styles.secaoDisponibilidade}>
            <Text style={styles.secaoTitulo}>Marketplace</Text>
            <Checkbox label="Disponível para venda?" value={disponivelVenda} onToggle={() => setDisponivelVenda(p => !p)} />
          </View>
        </View>
        <View style={styles.separador} />
        <TouchableOpacity style={styles.botao} onPress={handleCadastrar}>
          <Text style={styles.botaoTexto}>CADASTRAR</Text>
        </TouchableOpacity>
      </ScrollView>
      <Modal visible={modalCategoriaVisivel} transparent animationType="fade" onRequestClose={() => setModalCategoriaVisivel(false)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setModalCategoriaVisivel(false)}>
          <View style={styles.modalBox}>
            <View style={styles.modalChipsContainer}>
              {categoriasDisponiveis.map((item) => {
                const selecionado = categoriaSelecionada === item;
                return (
                  <TouchableOpacity
                    key={item}
                    style={[styles.modalChip, selecionado && styles.modalChipSelected]}
                    onPress={() => handleSelecionarCategoria(item)}
                  >
                    <Text style={[styles.modalChipText, selecionado && styles.modalChipTextSelected]}>{item}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
      <Modal visible={modalEstadoVisivel} transparent animationType="fade" onRequestClose={() => setModalEstadoVisivel(false)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setModalEstadoVisivel(false)}>
          <View style={styles.modalBox}>
            {ESTADOS_PRODUTO.map((item) => (
              <TouchableOpacity
                key={item}
                style={[styles.modalItem, estadoProduto === item && styles.modalItemSelecionado]}
                onPress={() => { setEstadoProduto(item); setModalEstadoVisivel(false); }}
              >
                <Text style={styles.modalItemTexto}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
      <Modal visible={modalDuracaoVisivel} transparent animationType="slide" onRequestClose={() => setModalDuracaoVisivel(false)}>
        <View style={styles.timerOverlay}>
          <View style={styles.timerBox}>
            <Text style={styles.timerTitulo}>Selecionar Duracao</Text>
            <View style={styles.timerPickerRow}>
              <ScrollPicker
                data={HORAS}
                selectedValue={horas}
                onValueChange={setHoras}
                label="Horas"
              />
              <Text style={styles.timerSeparador}>:</Text>
              <ScrollPicker
                data={MINUTOS}
                selectedValue={minutos}
                onValueChange={setMinutos}
                label="Minutos"
              />
            </View>
            <View style={styles.timerBotoes}>
              <TouchableOpacity
                style={[styles.timerBtn, styles.timerBtnCancelar]}
                onPress={() => setModalDuracaoVisivel(false)}
              >
                <Text style={styles.timerBtnTexto}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.timerBtn, styles.timerBtnConfirmar]}
                onPress={() => setModalDuracaoVisivel(false)}
              >
                <Text style={[styles.timerBtnTexto, { color: '#fff' }]}>Confirmar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f0f0f0' },
  container: { padding: 16, paddingTop: 16, flexGrow: 1 },
  voltarBtn: { marginBottom: 4 },
  voltarTexto: { fontSize: 15, color: '#333' },
  titulo: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', color: '#111', marginBottom: 20 },
  secao: { backgroundColor: '#e0e0e0', borderRadius: 12, padding: 16, marginBottom: 16 },
  secaoTitulo: { fontSize: 13, color: '#555', marginBottom: 12 },
  inputRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#b0b0b0',
    borderRadius: 20, paddingHorizontal: 14, marginBottom: 10, height: 44, flex: 1,
  },
  inputRowDesabilitado: { backgroundColor: '#c8c8c8', opacity: 0.5 },
  input: { flex: 1, fontSize: 14, color: '#222', paddingVertical: 0 },
  inputFakeText: { flex: 1, fontSize: 14, color: '#222' },
  placeholderColor: { color: '#444' },
  textoDesabilitado: { color: '#aaa' },
  linhaDouble: { flexDirection: 'row', gap: 10, marginBottom: 0 },
  inputHalf: { flex: 1, marginBottom: 10 },
  tipoBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#b0b0b0',
    borderRadius: 20, paddingHorizontal: 14, height: 44, gap: 8,
  },
  tipoBtnAtivo: { backgroundColor: '#999' },
  tipoBtnTexto: { fontSize: 14, color: '#222', fontWeight: '500' },
  textArea: { backgroundColor: '#d4d4d4', borderRadius: 10, padding: 12, fontSize: 14, color: '#222', minHeight: 90 },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 10 },
  checkboxLabel: { fontSize: 14, color: '#222' },
  imagemBtn: {
    flex: 1, backgroundColor: '#e0e0e0', borderRadius: 12,
    alignItems: 'center', justifyContent: 'center', padding: 16, minHeight: 120,
  },
  imagemPreview: { width: '100%', height: 110, borderRadius: 10, resizeMode: 'cover' },
  imagemTexto: { fontSize: 13, color: '#444', textAlign: 'center', marginTop: 6 },
  imagemFormato: { fontSize: 11, color: '#777', marginTop: 4 },
  secaoDisponibilidade: { flex: 1.5, backgroundColor: '#e0e0e0', borderRadius: 12, padding: 14, justifyContent: 'center' },
  separador: { borderTopWidth: 1, borderColor: '#ccc', marginVertical: 16 },
  botao: { backgroundColor: '#d6d6d6', padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 24 },
  botaoTexto: { color: '#333', fontSize: 15, fontWeight: 'bold', letterSpacing: 1 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { backgroundColor: '#fff', borderRadius: 12, width: 300, padding: 16, overflow: 'hidden', elevation: 6, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8 },
  modalChipsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  modalChip: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 999, backgroundColor: '#EAEAEA' },
  modalChipSelected: { backgroundColor: '#1976D2' },
  modalChipText: { fontSize: 13, color: '#374151' },
  modalChipTextSelected: { color: '#FFFFFF' },
  modalItem: { paddingVertical: 14, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#eee' },
  modalItemSelecionado: { backgroundColor: '#e0e0e0' },
  modalItemRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  modalItemTexto: { fontSize: 15, color: '#222' },
  timerOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  timerBox: { backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 24, paddingBottom: 36 },
  timerTitulo: { fontSize: 17, fontWeight: '600', textAlign: 'center', color: '#111', marginBottom: 20 },
  timerPickerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  timerSeparador: { fontSize: 30, fontWeight: 'bold', color: '#333', marginHorizontal: 8, marginTop: 18 },
  timerBotoes: { flexDirection: 'row', gap: 12 },
  timerBtn: { flex: 1, padding: 14, borderRadius: 10, alignItems: 'center' },
  timerBtnCancelar: { backgroundColor: '#e0e0e0' },
  timerBtnConfirmar: { backgroundColor: '#555' },
  timerBtnTexto: { fontSize: 15, fontWeight: '600', color: '#333' },
});