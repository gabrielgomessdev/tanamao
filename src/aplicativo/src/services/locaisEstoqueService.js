import { API_URL } from "./api";

// mostrar os locais de estoque
export async function listarLocaisEstoque() {
  try {
    const response = await fetch(
      `${API_URL}/locaisEstoque`
    );

    if (!response.ok) {
      throw new Error("Erro ao buscar locais");
    }

    return await response.json();
  } catch (error) {
    console.log(
      "Erro ao carregar locais:",
      error
    );

    return [];
  }
}

// cadastrar um local
export async function cadastrarLocalEstoque(
  dados
) {
  try {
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
  } catch (error) {
    console.log(
      "Erro ao cadastrar local:",
      error
    );
  }
}

// editar
export async function editarLocalEstoque(
  id,
  dados
) {
  try {
    const response = await fetch(
      `${API_URL}/locaisEstoque/${id}`,
      {
        method: "PATCH",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify(dados),
      }
    );

    return await response.json();
  } catch (error) {
    console.log(
      "Erro ao editar local:",
      error
    );
  }
}

// excluir um local
export async function excluirLocalEstoque(
  id
) {
  try {
    await fetch(
      `${API_URL}/locaisEstoque/${id}`,
      {
        method: "DELETE",
      }
    );
  } catch (error) {
    console.log(
      "Erro ao excluir local:",
      error
    );
  }
}