import { API_URL } from "./api";

import {
    buscarProdutoPorId,
    atualizarProduto
} from './estoqueService';

import { registrarMovimentacao } from './movimentacoesService';

function normalizarNumero(valor, fallback = 0) {
    const numero = Number(valor);
    return Number.isFinite(numero) ? numero : fallback;
}

function normalizarStatus(status) {
    const statusNormalizado = String(status || "").trim().toLowerCase();

    if (statusNormalizado === "pendente" || statusNormalizado === "em analise") {
        return "em análise";
    }

    return status || "em análise";
}

function normalizarTipo(tipo) {
    const tipoNormalizado = String(tipo || "").trim().toLowerCase();

    if (tipoNormalizado === "orcamento") {
        return "orçamento";
    }

    return tipo || "pedido";
}

// READ: Exibição das solicitações recebidas pelo prestador
export async function ExibirSolicitacoesRecebidas(idPrestador) {
    try {
        const [resSolicitacoes, resItens, resServicos, resProdutos, resClientes] = await Promise.all([
            fetch(`${API_URL}/solicitacoesServico`),
            fetch(`${API_URL}/itensSolicitacao`),
            fetch(`${API_URL}/servicos`),
            fetch(`${API_URL}/produtos`),
            fetch(`${API_URL}/usuarios`)
        ]);

        if (!resSolicitacoes.ok || !resItens.ok || !resServicos.ok || !resProdutos.ok || !resClientes.ok) {
            throw new Error("Erro ao buscar dados do servidor");
        }

        const solicitacoes = await resSolicitacoes.json();
        const todosOsItens = await resItens.json();
        const todosOsServicos = await resServicos.json();
        const todosOsProdutos = await resProdutos.json();
        const todosOsClientes = await resClientes.json();

        const solicitacoesDoPrestador = solicitacoes.filter(
            (solicitacao) => solicitacao.id_prestador?.toString() === idPrestador?.toString()
        );

        return solicitacoesDoPrestador.map((solicitacao) => {
            const infoCliente = solicitacao.id_cliente
                ? todosOsClientes.find((cliente) => cliente.id?.toString() === solicitacao.id_cliente?.toString())
                : null;

            const itensDaSolicitacao = todosOsItens
                .filter((item) => item.id_solicitacao?.toString() === solicitacao.id?.toString())
                .map((item) => {
                    let nomeItemIdentificado = "Item desconhecido";

                    if (item.id_servico) {
                        const infoServico = todosOsServicos.find((servico) => servico.id?.toString() === item.id_servico?.toString());
                        if (infoServico) {
                            nomeItemIdentificado = infoServico.nome;
                        }
                    } else if (item.id_produto) {
                        const infoProduto = todosOsProdutos.find((produto) => produto.id?.toString() === item.id_produto?.toString());
                        if (infoProduto) {
                            nomeItemIdentificado = infoProduto.nome;
                        }
                    }

                    return {
                        id_item: item.id,
                        nome_item: nomeItemIdentificado,
                        quantidade: normalizarNumero(item.quantidade, 1),
                        preco_un: normalizarNumero(item.preco_unitario),
                        observacao_item: item.observacao || ""
                    };
                });

            return {
                ...solicitacao,
                tipo: normalizarTipo(solicitacao.tipo),
                status: normalizarStatus(solicitacao.status),
                nome_cliente: infoCliente ? infoCliente.nome : `Cliente #${solicitacao.id_cliente}`,
                avaliacao_media_cliente: infoCliente?.avaliacao_media ?? null,
                itens: itensDaSolicitacao,
                valor_total: normalizarNumero(solicitacao.valor_total)
            };
        });
    } catch (error) {
        console.log("Erro ao carregar solicitações recebidas: ", error);
        return [];
    }
}

// UPDATE: Aceitar uma solicitação recebida
export async function AceitarSolicitacao(id, modalidade, valorTaxa) {
    try {
        const itensResponse = await fetch(
            `${API_URL}/itensSolicitacao`
        );

        const itens = await itensResponse.json();

        const itensDaSolicitacao = itens.filter(
            item =>
                item.id_solicitacao?.toString() ===
                idSolicitacao?.toString()
        );

        // baixa estoque
        for (const item of itensDaSolicitacao) {

            if (!item.id_produto) continue;

            const produto =
                await buscarProdutoPorId(
                    item.id_produto
                );

            const estoqueAtual =
                Number(produto.estoque || 0);

            const quantidadeVendida =
                Number(item.quantidade || 0);

            const novoEstoque =
                Math.max(
                    estoqueAtual -
                    quantidadeVendida,
                    0
                );

            await atualizarProduto(
                produto.id,
                {
                    estoque: novoEstoque,
                    quantidade: novoEstoque,
                }
            );

            await registrarMovimentacao({
                tipo: "Saída",
                produto: produto.nome,
                produto_id: produto.originalId || produto.id,
                codigo: produto.codigo || produto.id,
                id_prestador: produto.id_prestador,

                preco: produto.preco || 0,
                marca: produto.marca || "",
                embalagem: produto.embalagem || "",
                peso: produto.peso || "",

                classificacao: "Produto",
                disponivel: true,

                quantidade: quantidadeVendida,

                estoque_anterior: estoqueAtual,
                estoque_atual: novoEstoque,

                local: produto.local || "Não informado",

                observacao: `Pedido #${id}`,

                data: new Date().toLocaleDateString("pt-BR")
            });
        }

        const response = await fetch(
            `${API_URL}/solicitacoesServico/${id}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: 'aceito',
                    taxa_entrega_visita: modalidade != "retirada" ? parseFloat(valorTaxa) : null
                })
            }
        );

        return response.ok;

    } catch (error) {
        console.log(
            "Erro ao aceitar a solicitação:",
            error
        );

        return false;
    }
}

// UPDATE: Recusar uma solicitação recebida
export async function RecusarSolicitacao(id, motivo) {
    try {
        const response = await fetch(
            `${API_URL}/solicitacoesServico/${id}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: "recusado",
                    justificativa_recusa_cancelamento: motivo
                })
            }
        );

        return response.ok;
    } catch (error) {
        console.log("Erro ao recusar a solicitação: ", error);
    }
}

// UPDATE: Confirmar o pagamento
export async function RegistrarPagamento(id, meioPagamento, novoValorTotal = null) {
    try {
        const resSolicitacao = await fetch(`${API_URL}/solicitacoesServico/${id}`);
        if (!resSolicitacao.ok) {
            throw new Error("Erro ao buscar a solicitação.");
        }

        const solicitacao = await resSolicitacao.json();
        const dadosAtualizacao = {
            status_pagamento: "pago",
            forma_pagamento: meioPagamento,
            status: "finalizado"
        };

        if (normalizarTipo(solicitacao.tipo) === "orçamento" && novoValorTotal !== null && novoValorTotal !== "") {
            dadosAtualizacao.valor_total = Number(String(novoValorTotal).replace(",", "."));
        }

        const response = await fetch(`${API_URL}/solicitacoesServico/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dadosAtualizacao)
        });

        return response.ok;
    } catch (error) {
        console.log("Erro ao registrar o pagamento: ", error);
        return false;
    }
}

// UPDATE: Avaliar cliente
export async function AvaliarCliente(idSolicitacao, notaAtribuida, comentarioNota) {
    try {
        const response = await fetch(
            `${API_URL}/solicitacoesServico/${idSolicitacao}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    avaliacao_prestador: notaAtribuida,
                    comentario_prestador: comentarioNota
                })
            }
        );

        return response.ok;
    } catch (error) {
        console.log("Erro ao avaliar o cliente: ", error);
    }
}
