import { API_URL } from "./api";

//READ: Exibição das solicitações recebidas pelo prestador
export async function ExibirSolicitacoesRecebidas(idPrestador) {
    try {
        const response = await fetch(
            `${API_URL}/solicitacoesServico?id_prestador=${idPrestador}`
        );

        if (!response.ok) {
            throw new Error("Erro ao buscar solicitações recebidas");
        }

        return await response.json();

    } catch(error) {
        console.log(
            "Erro ao carregar solicitações recebidas: ", error
        );

        return [];
    }
}

// UPDATE: Aceitar uma solicitação recebida
export async function AceitarSolicitacao(id) {
    try {
        const response = await fetch(
            `${API_URL}/solicitacoesServico/${id}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({status: 'aceito'}),
            }
        );
    } catch(error) {
        console.log(
            "Erro ao aceitar a solicitação: ", error
        )
    }
}

// UPDATE: Recusar uma solicitação recebida
export async function RecusarSolicitacao(id, motivo) {
    try {
        const response = await fetch(
            `${API_URL}/solicitacoesServico/{id}`,
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    status: 'recusado',
                    justificativa_recusa_cancelamento: motivo
                })
            }
        );

    } catch(error) {
        console.log(
            "Erro ao recusar a solicitação: ", error
        )
    }
}

// UPDATE: Confirmar o pagamento

 