import { API_URL } from "../../../services/api";

const ENDPOINT = `${API_URL}/contas`;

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
    const movimentacaoExistente = novaMov.id
      ? await buscarMovimentacaoPorId(novaMov.id)
      : null;

    const url = movimentacaoExistente
      ? `${ENDPOINT}/${encodeURIComponent(novaMov.id)}`
      : ENDPOINT;

    const response = await fetch(url, {
      method: movimentacaoExistente ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(novaMov),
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
    const response = await fetch(ENDPOINT);

    if (!response.ok) {
      throw new Error("Erro ao buscar movimentacoes financeiras");
    }

    return await response.json();
  } catch (error) {
    console.log("Erro ao carregar movimentacoes financeiras:", error);
    return [];
  }
}

export async function excluirMovimentacao(id) {
  try {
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
