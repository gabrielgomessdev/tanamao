import { API_URL } from "../../../services/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ENDPOINT = `${API_URL}/contas`;

async function buscarUsuarioLogado() {
  const usuarioStorage = await AsyncStorage.getItem("@usuario");

  if (!usuarioStorage) {
    throw new Error("Usuario logado nao encontrado");
  }

  return JSON.parse(usuarioStorage);
}

function pertenceAoUsuario(movimentacao, usuario) {
  const idUsuario = String(usuario.id);
  const idPrestador = movimentacao.id_prestador ?? movimentacao.id_usuario;

  return String(idPrestador) === idUsuario;
}

function temDono(movimentacao) {
  return (
    movimentacao.id_prestador !== undefined ||
    movimentacao.id_usuario !== undefined
  );
}

async function buscarTodasMovimentacoes() {
  const response = await fetch(ENDPOINT);

  if (!response.ok) {
    throw new Error("Erro ao buscar movimentacoes financeiras");
  }

  return await response.json();
}

function obterProximoId(movimentacoes) {
  const maiorId = movimentacoes.reduce((maior, item) => {
    const idNumerico = Number(item.id);
    return Number.isInteger(idNumerico) && idNumerico > maior
      ? idNumerico
      : maior;
  }, 0);

  return maiorId + 1;
}

async function buscarMovimentacaoPorId(id) {
  const response = await fetch(`${ENDPOINT}/${encodeURIComponent(id)}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Erro ao buscar movimentacao financeira");
  }

  return await response.json();
}

export async function salvarMovimentacao(novaMov) {
  try {
    const usuario = await buscarUsuarioLogado();
    const movimentacaoExistente = novaMov.id
      ? await buscarMovimentacaoPorId(novaMov.id)
      : null;

    if (
      movimentacaoExistente &&
      temDono(movimentacaoExistente) &&
      !pertenceAoUsuario(movimentacaoExistente, usuario)
    ) {
      throw new Error("Movimentacao financeira nao pertence ao usuario logado");
    }

    const todasMovimentacoes = movimentacaoExistente
      ? null
      : await buscarTodasMovimentacoes();
    const movimentacaoComUsuario = {
      ...novaMov,
      id: movimentacaoExistente
        ? novaMov.id
        : obterProximoId(todasMovimentacoes),
      id_prestador: novaMov.id_prestador ?? usuario.id,
      id_usuario: novaMov.id_usuario ?? usuario.id,
    };

    const url = movimentacaoExistente
      ? `${ENDPOINT}/${encodeURIComponent(movimentacaoComUsuario.id)}`
      : ENDPOINT;

    const response = await fetch(url, {
      method: movimentacaoExistente ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(movimentacaoComUsuario),
    });

    if (!response.ok) {
      throw new Error("Erro ao salvar movimentacao financeira");
    }

    return await response.json();
  } catch (error) {
    console.log("Erro ao salvar movimentacao financeira:", error);
  }
}

export async function buscarMovimentacoes() {
  try {
    const usuario = await buscarUsuarioLogado();
    const movimentacoes = await buscarTodasMovimentacoes();

    return movimentacoes.filter((item) => pertenceAoUsuario(item, usuario));
  } catch (error) {
    console.log("Erro ao carregar movimentacoes financeiras:", error);
    return [];
  }
}

export async function excluirMovimentacao(id) {
  try {
    const usuario = await buscarUsuarioLogado();
    const movimentacaoExistente = await buscarMovimentacaoPorId(id);

    if (
      !movimentacaoExistente ||
      (temDono(movimentacaoExistente) &&
        !pertenceAoUsuario(movimentacaoExistente, usuario))
    ) {
      throw new Error("Movimentacao financeira nao pertence ao usuario logado");
    }

    const response = await fetch(`${ENDPOINT}/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Erro ao excluir movimentacao financeira");
    }
  } catch (error) {
    console.log("Erro ao excluir movimentacao financeira:", error);
  }
}
