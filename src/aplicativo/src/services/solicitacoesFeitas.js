import { API_URL } from "./api";

//READ: Exibição das solicitações feitas pelo cliente
export async function ExibirSolicitacoesFeitas(idCliente) {
    try {
        const [resSolicitacoes, resItens, resServicos, resProdutos, resPrestadores] = await Promise.all([
            fetch(`${API_URL}/solicitacoesServico`),
            fetch(`${API_URL}/itensSolicitacao`),
            fetch(`${API_URL}/servicos`),
            fetch(`${API_URL}/produtos`),
            fetch(`${API_URL}/usuarios`)
        ]);

        if (!resSolicitacoes.ok || !resItens.ok || !resServicos.ok || !resProdutos.ok || !resPrestadores.ok) {
            throw new Error('Erro ao buscar dados do servidor');
        }

        const solicitacoes = await resSolicitacoes.json();
        const todosOsItens = await resItens.json();
        const todosOsServicos = await resServicos.json();
        const todosOsProdutos = await resProdutos.json();
        const todosOsPrestadores = await resPrestadores.json();

        const solicitacoesDoCliente = solicitacoes.filter(
            solicitacao => solicitacao.id_cliente?.toString() ===idCliente?.toString()
        );

        const dadosFormatados = solicitacoesDoCliente.map((solicitacao) => {
            const infoPrestador = solicitacao.id_prestador 
                ? todosOsPrestadores.find(p => p.id?.toString() === solicitacao.id_prestador.toString())
                : null;

            const itensDaSolicitacao = todosOsItens
                .filter(item => item.id_solicitacao?.toString() ===
                solicitacao.id?.toString())
                .map(item => {
                    let nomeItemIdentificado = 'Item desconhecido';

                    if(item.id_servico) {
                        const infoServico = todosOsServicos.find(s => s.id?.toString() === item.id_servico?.toString());

                        if (infoServico) {
                            nomeItemIdentificado = infoServico.nome;
                        }
                    } else if (item.id_produto) {
                        const infoProduto = todosOsProdutos.find(p => p.id?.toString() === item.id_produto?.toString());

                        if(infoProduto) {
                            nomeItemIdentificado = infoProduto.nome;
                        }
                    }

                    return {
                        id_item: item.id,
                        nome_item: nomeItemIdentificado,
                        quantidade: item.quantidade,
                        preco_un: item.preco_unitario,
                        observacao_item: item.observacao || ""
                    };
                });
            
                return {
                    ...solicitacao,
                    id_prestador: solicitacao.id_prestador,
                    nome_prestador: infoPrestador ? infoPrestador.nome : `Prestador #${solicitacao.id_prestador},`,
                    avaliacao_media_prestador: infoPrestador?.avaliacao_media ?? null,
                    itens: itensDaSolicitacao,
                    valor_total: solicitacao.valor_total
                };
            });
        
            return dadosFormatados;

    } catch (error) {
        console.log("Erro ao carregar solicitações recebidas: ", error);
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

// UPDATE: Avaliar prestador
export async function AvaliarPrestador (idSolicitacao, notaAtribuida, comentarioNota) {
    try {
        const response = await fetch(
            `${API_URL}/solicitacoesServico/${idSolicitacao}`,
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    avaliacao_cliente: notaAtribuida,
                    comentario_cliente: comentarioNota
                })
            }
        );

        return response.ok;

    } catch (error) {
        console.log(
            "Erro ao avaliar o prestador: ", error
        )
    }
}