import { API_URL } from "./api";

export async function listarMovimentacoes() {
  try {
    const response = await fetch(
      `${API_URL}/movimentacoesEstoque`
    );

    if (!response.ok) {
      throw new Error(
        "Erro ao buscar movimentações"
      );
    }

    return await response.json();
  } catch (error) {
    console.log(
      "Erro ao carregar movimentações:",
      error
    );

    return [];
  }
}

export async function registrarMovimentacao(
  dados
) {
  try {
    const response = await fetch(
      `${API_URL}/movimentacoesEstoque`,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify(dados)
      }
    );

    if (!response.ok) {
      throw new Error(
        "Erro ao registrar movimentação"
      );
    }

    return await response.json();
  } catch (error) {
    console.log(
      "Erro ao registrar movimentação:",
      error
    );
  }
}