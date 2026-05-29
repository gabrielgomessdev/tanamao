import { API_URL } from './api';

export async function cadastrarServico(dados) {
  try {
    const response = await fetch(`${API_URL}/servicos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...dados,
        disponivel: dados.disponivel ?? true,
        data_cadastro: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error('Erro ao cadastrar serviço.');
    }

    return await response.json();
  } catch (error) {
    console.error('Erro no serviço de cadastro de serviço:', error);
    throw error;
  }
}

export async function cadastrarProduto(dados) {
  try {
    const response = await fetch(`${API_URL}/produtos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...dados,
        disponivel: dados.disponivel ?? true,
        data_cadastro: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error('Erro ao cadastrar produto.');
    }

    return await response.json();
  } catch (error) {
    console.error('Erro no serviço de cadastro de produto:', error);
    throw error;
  }
}

export async function atualizarServico(id, dados) {
  try {
    const response = await fetch(`${API_URL}/servicos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dados),
    });

    if (!response.ok) {
      throw new Error('Erro ao atualizar serviço.');
    }

    return await response.json();
  } catch (error) {
    console.error('Erro no serviço de atualização de serviço:', error);
    throw error;
  }
}

export async function atualizarProduto(id, dados) {
  try {
    const response = await fetch(`${API_URL}/produtos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dados),
    });

    if (!response.ok) {
      throw new Error('Erro ao atualizar produto.');
    }

    return await response.json();
  } catch (error) {
    console.error('Erro no serviço de atualização de produto:', error);
    throw error;
  }
}

export async function listarServicos() {
  try {
    const response = await fetch(`${API_URL}/servicos`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Erro ao listar serviços.');
    }

    return await response.json();
  } catch (error) {
    console.error('Erro no serviço de listagem de serviços:', error);
    throw error;
  }
}

export async function listarProdutos() {
  try {
    const response = await fetch(`${API_URL}/produtos`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Erro ao listar produtos.');
    }

    return await response.json();
  } catch (error) {
    console.error('Erro no serviço de listagem de produtos:', error);
    throw error;
  }
}
