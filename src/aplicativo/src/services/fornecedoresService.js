import { API_URL } from './api';

export async function listarFornecedores() {
  try {
    const response = await fetch(
      `${API_URL}/fornecedores`
    );

    if (!response.ok) {
      throw new Error(
        'Erro ao buscar fornecedores'
      );
    }

    return await response.json();
  } catch (error) {
    console.log(
      'Erro ao listar fornecedores:',
      error
    );

    return [];
  }
}

export async function cadastrarFornecedor(
  dados
) {
  try {
    const response = await fetch(
      `${API_URL}/fornecedores`,
      {
        method: 'POST',

        headers: {
          'Content-Type':
            'application/json',
        },

        body: JSON.stringify(dados),
      }
    );

    if (!response.ok) {
      throw new Error(
        'Erro ao cadastrar fornecedor'
      );
    }

    return await response.json();
  } catch (error) {
    console.log(
      'Erro ao cadastrar fornecedor:',
      error
    );

    throw error;
  }
}

export async function editarFornecedor(
  id,
  dados
) {
  try {
    const response = await fetch(
      `${API_URL}/fornecedores/${id}`,
      {
        method: 'PATCH',

        headers: {
          'Content-Type':
            'application/json',
        },

        body: JSON.stringify(dados),
      }
    );

    if (!response.ok) {
      throw new Error(
        'Erro ao editar fornecedor'
      );
    }

    return await response.json();
  } catch (error) {
    console.log(
      'Erro ao editar fornecedor:',
      error
    );

    throw error;
  }
}

export async function excluirFornecedor(
  id
) {
  try {
    const response = await fetch(
      `${API_URL}/fornecedores/${id}`,
      {
        method: 'DELETE',
      }
    );

    if (!response.ok) {
      throw new Error(
        'Erro ao excluir fornecedor'
      );
    }

    return true;
  } catch (error) {
    console.log(
      'Erro ao excluir fornecedor:',
      error
    );

    throw error;
  }
}