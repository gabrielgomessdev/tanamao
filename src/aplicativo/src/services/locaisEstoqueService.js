import { API_URL } from "./api";

export async function listarLocaisEstoque(
  prestadorId
) {
  try {

    const response = await fetch(
      `${API_URL}/locaisEstoque`
    );

    if (!response.ok) {
      throw new Error(
        "Erro ao buscar locais"
      );
    }

    const locais =
      await response.json();

    return locais.filter(
      (local) =>
        String(local.prestadorId) ===
        String(prestadorId)
    );

  } catch (error) {

    console.log(
      "Erro ao carregar locais:",
      error
    );

    return [];
  }
}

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