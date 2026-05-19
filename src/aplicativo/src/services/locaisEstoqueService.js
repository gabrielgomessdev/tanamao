import { API_URL } from "./api";

// LISTAR
export async function listarLocaisEstoque() {
  const response = await fetch(
    `${API_URL}/locaisEstoque`
  );

  return await response.json();
}

// CADASTRAR
export async function cadastrarLocalEstoque(
  dados
) {
  const response = await fetch(
    `${API_URL}/locaisEstoque`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        ...dados,

        ativo: true,

        dataCadastro:
          new Date().toISOString(),
      }),
    }
  );

  return await response.json();
}

// EDITAR
export async function editarLocalEstoque(
  id,
  dados
) {
  const response = await fetch(
    `${API_URL}/locaisEstoque/${id}`,
    {
      method: "PUT",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify(dados),
    }
  );

  return await response.json();
}

// EXCLUIR
export async function excluirLocalEstoque(
  id
) {
  await fetch(
    `${API_URL}/locaisEstoque/${id}`,
    {
      method: "DELETE",
    }
  );
}