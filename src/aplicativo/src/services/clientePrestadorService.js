import { API_URL } from './api';

function normalizarId(valor) {
    return valor == null ? null : String(valor);
}

function normalizarStatus(status) {
    const statusNormalizado = String(status || '').trim().toLowerCase();

    if (statusNormalizado === 'pendente' || statusNormalizado === 'em analise') {
        return 'em análise';
    }

    return status || 'em análise';
}

function obterDataOrdenacao(item) {
    return item?.data_solicitacao || item?.horario_saida || item?.data_atendimento || '';
}

export async function listarClientesPrestador(prestadorId) {
    try {
        const [
            solicitacoesResponse,
            itensResponse,
            usuariosResponse,
            servicosResponse,
            produtosResponse,
        ] = await Promise.all([
            fetch(`${API_URL}/solicitacoesServico`),
            fetch(`${API_URL}/itensSolicitacao`),
            fetch(`${API_URL}/usuarios`),
            fetch(`${API_URL}/servicos`),
            fetch(`${API_URL}/produtos`),
        ]);

        if (
            !solicitacoesResponse.ok ||
            !itensResponse.ok ||
            !usuariosResponse.ok ||
            !servicosResponse.ok ||
            !produtosResponse.ok
        ) {
            throw new Error('Erro ao carregar dados de clientes do prestador.');
        }

        const [
            solicitacoes,
            itensSolicitacao,
            usuarios,
            servicos,
            produtos,
        ] = await Promise.all([
            solicitacoesResponse.json(),
            itensResponse.json(),
            usuariosResponse.json(),
            servicosResponse.json(),
            produtosResponse.json(),
        ]);

        const prestadorIdNormalizado = normalizarId(prestadorId);
        const clientesMap = new Map();

        solicitacoes
            .filter((solicitacao) => normalizarId(solicitacao.id_prestador) === prestadorIdNormalizado)
            .sort((a, b) => {
                const dataA = new Date(obterDataOrdenacao(a)).getTime();
                const dataB = new Date(obterDataOrdenacao(b)).getTime();
                return dataB - dataA;
            })
            .forEach((solicitacao) => {
                const cliente = usuarios.find(
                    (user) => normalizarId(user.id) === normalizarId(solicitacao.id_cliente)
                );

                if (!cliente) {
                    return;
                }

                const itensDaSolicitacao = itensSolicitacao.filter(
                    (item) => normalizarId(item.id_solicitacao) === normalizarId(solicitacao.id)
                );

                const nomesItens = itensDaSolicitacao
                    .map((item) => {
                        if (item.id_servico != null) {
                            return servicos.find(
                                (servico) => normalizarId(servico.id) === normalizarId(item.id_servico)
                            )?.nome;
                        }

                        if (item.id_produto != null) {
                            return produtos.find(
                                (produto) => normalizarId(produto.id) === normalizarId(item.id_produto)
                            )?.nome;
                        }

                        return null;
                    })
                    .filter(Boolean);

                const descricaoServicos = nomesItens.length > 0
                    ? Array.from(new Set(nomesItens)).join(', ')
                    : 'Itens não identificados';

                const chaveCliente = normalizarId(cliente.id);
                const registroAtual = clientesMap.get(chaveCliente);

                if (!registroAtual) {
                    clientesMap.set(chaveCliente, {
                        id: cliente.id,
                        nome: cliente.nome,
                        email: cliente.email,
                        telefone: cliente.telefone,
                        servico: descricaoServicos,
                        status: normalizarStatus(solicitacao.status),
                        quantidadeSolicitacoes: 1,
                        ultimaSolicitacao: solicitacao.data_solicitacao || null,
                    });
                    return;
                }

                const servicosCombinados = new Set(
                    `${registroAtual.servico}, ${descricaoServicos}`
                        .split(',')
                        .map((item) => item.trim())
                        .filter(Boolean)
                );

                clientesMap.set(chaveCliente, {
                    ...registroAtual,
                    servico: Array.from(servicosCombinados).join(', '),
                    quantidadeSolicitacoes: registroAtual.quantidadeSolicitacoes + 1,
                    ultimaSolicitacao: registroAtual.ultimaSolicitacao || solicitacao.data_solicitacao || null,
                });
            });

        return Array.from(clientesMap.values());
    } catch (error) {
        console.log(error);
        return [];
    }
}
