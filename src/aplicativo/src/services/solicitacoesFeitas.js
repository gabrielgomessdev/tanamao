import { API_URL } from "./api";

//READ: Exibição das solicitações feitas pelo cliente
export async function ExibirSolicitacoesFeitas(idCliente) {
    try {
        const response = await fetch(
            `${API_URL}/solicitacoesServico?id_cliente=${idCliente}`
        );

        if (!response.ok) {
            throw new Error("Erro ao buscar solicitações feitas");
        }

        return await response.json();

    } catch(error) {
        console.log(
            "Erro ao carregar solicitações feitas: ", error
        );

        return [];
    }
}

// CREATE: Registrar uma solicitação de serviço
export async function CriarSolicitacaoServico(dados) {
    try {
        const response = await fetch(
            `${API_URL}/solicitacoesServico`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dados)
            }
        );

        if (!response.ok) {
            throw new Error('Erro ao criar solicitação');
        }

        return await response.json();
    } catch (error) {
        console.log('Erro ao criar solicitação:', error);
        throw error;
    }
}

// CREATE: Registrar uma solicitação de produto
export async function CriarSolicitacaoProduto(dados) {
    try {
        const response = await fetch(
            `${API_URL}/solicitacoesServico`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dados)
            }
        );

        if (!response.ok) {
            throw new Error('Erro ao criar solicitação de produto');
        }

        return await response.json();
    } catch (error) {
        console.log('Erro ao criar solicitação de produto:', error);
        throw error;
    }
}

// UPDATE: Cancelar uma solicitação feita
export async function CancelarSolicitacaoFeita(id, motivo) {
    try {
        const response = await fetch (
            `${API_URL}/solicitacoesServico/{id}`,
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': "application/json"
                },
                body: JSON.stringify({
                    status: 'cancelado',
                    justificativa_recusa_cancelamento: motivo
                })
            } 
        );

        return await response.json();

    } catch(error) {
        console.log(
            "Erro ao cancelar a solicitação: ", error
        );
    }
}