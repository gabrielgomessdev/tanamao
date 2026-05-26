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
