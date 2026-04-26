import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "@financeiro";

export async function salvarMovimentacao(novaMov) {
  const dados = await buscarMovimentacoes();

  const index = dados.findIndex(
    item => String(item.id) === String(novaMov.id)
  );

  if (index >= 0) {
    dados[index] = novaMov;
  } else {
    dados.push(novaMov);
  }

  await AsyncStorage.setItem(KEY, JSON.stringify(dados));
}

export async function buscarMovimentacoes() {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
}

export async function excluirMovimentacao(id) {
  const dados = await buscarMovimentacoes();

  const filtrados = dados.filter(
    item => String(item.id) !== String(id)
  );

  await AsyncStorage.setItem(KEY, JSON.stringify(filtrados));
}