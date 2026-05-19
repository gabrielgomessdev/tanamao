import { API_URL } from "./api";

// LISTAR
export async function listarMovimentacoes() {
  const response = await fetch(`${API_URL}/movimentacoesEstoque`);
  return await response.json();
}

// CADASTRAR
export async function registrarMovimentacao(dados) {
  const response = await fetch(`${API_URL}/movimentacoesEstoque`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...dados,
      id: Date.now(),
    }),
  });

  return await response.json();
}