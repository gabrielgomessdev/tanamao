import { API_URL } from "./api";

function normalizarNumero(valor, fallback = 0) {
    const numero = Number(valor);
    return Number.isFinite(numero) ? numero : fallback;
}

function normalizarTexto(valor, fallback = "") {
    return typeof valor === "string" ? valor.trim() : fallback;
}

function normalizarStatus(status) {
    const statusNormalizado = normalizarTexto(status).toLowerCase();

    if (statusNormalizado === "pendente" || statusNormalizado === "em analise") {
        return "em análise";
    }

    return status || "em análise";
}

function normalizarTipo(tipo) {
    const tipoNormalizado = normalizarTexto(tipo).toLowerCase();

    if (tipoNormalizado === "orcamento") {
        return "orçamento";
    }

    return tipo || "pedido";
}

async function criarItensSolicitacao(itens, idSolicitacao) {
    const requisicoes = itens.map((item) =>
        fetch(`${API_URL}/itensSolicitacao`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                quantidade: normalizarNumero(item.quantidade, 1),
                observacao: normalizarTexto(item.observacao, null),
                preco_unitario: normalizarNumero(item.preco_unitario),
                id_solicitacao: idSolicitacao,
                id_produto: item.id_produto ?? null,
                id_servico: item.id_servico ?? null,
                id_ordem_servico: null,
                avaliacao_item: null
            })
        })
    );

    const respostas = await Promise.all(requisicoes);

    if (respostas.some((resposta) => !resposta.ok)) {
        throw new Error("Erro ao criar itens da solicitação");
    }

    return Promise.all(respostas.map((resposta) => resposta.json()));
}

async function criarSolicitacaoComItens(payloadSolicitacao, itens) {
    const response = await fetch(`${API_URL}/solicitacoesServico`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payloadSolicitacao)
    });

    if (!response.ok) {
        throw new Error("Erro ao criar solicitação");
    }

    const solicitacaoCriada = await response.json();

    if (Array.isArray(itens) && itens.length > 0) {
        await criarItensSolicitacao(itens, solicitacaoCriada.id);
    }

    return solicitacaoCriada;
}

// READ: Exibição das solicitações feitas pelo cliente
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
            throw new Error("Erro ao buscar dados do servidor");
        }

        const solicitacoes = await resSolicitacoes.json();
        const todosOsItens = await resItens.json();
        const todosOsServicos = await resServicos.json();
        const todosOsProdutos = await resProdutos.json();
        const todosOsPrestadores = await resPrestadores.json();

        const solicitacoesDoCliente = solicitacoes.filter(
            (solicitacao) => solicitacao.id_cliente?.toString() === idCliente?.toString()
        );

        return solicitacoesDoCliente.map((solicitacao) => {
            const infoPrestador = solicitacao.id_prestador
                ? todosOsPrestadores.find((prestador) => prestador.id?.toString() === solicitacao.id_prestador?.toString())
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
                nome_prestador: infoPrestador ? infoPrestador.nome : `Prestador #${solicitacao.id_prestador}`,
                telefone_prestador: infoPrestador?.telefone || "",
                avaliacao_media_prestador: infoPrestador?.avaliacao_media ?? null,
                itens: itensDaSolicitacao,
                valor_total: normalizarNumero(solicitacao.valor_total)
            };
        });
    } catch (error) {
        console.log("Erro ao carregar solicitações feitas:", error);
        return [];
    }
}

// CREATE: Registrar uma solicitação de serviço
export async function CriarSolicitacaoServico(dados) {
    try {
        return await criarSolicitacaoComItens(dados.solicitacao, dados.itens);
    } catch (error) {
        console.log("Erro ao criar solicitação:", error);
        throw error;
    }
}

// CREATE: Registrar uma solicitação de produto
export async function CriarSolicitacaoProduto(dados) {
    try {
        return await criarSolicitacaoComItens(dados.solicitacao, dados.itens);
    } catch (error) {
        console.log("Erro ao criar solicitação de produto:", error);
        throw error;
    }
}

// UPDATE: Cancelar uma solicitação feita
export async function CancelarSolicitacaoFeita(id, motivo) {
    try {
        const response = await fetch(
            `${API_URL}/solicitacoesServico/${id}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: "cancelado",
                    justificativa_recusa_cancelamento: motivo
                })
            }
        );

        return await response.json();
    } catch (error) {
        console.log("Erro ao cancelar a solicitação: ", error);
    }
}

// UPDATE: Avaliar prestador
export async function AvaliarPrestador(idSolicitacao, notaAtribuida, comentarioNota) {
    try {
        const response = await fetch(
            `${API_URL}/solicitacoesServico/${idSolicitacao}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    avaliacao_cliente: notaAtribuida,
                    comentario_cliente: comentarioNota
                })
            }
        );

        return response.ok;
    } catch (error) {
        console.log("Erro ao avaliar o prestador: ", error);
    }
}
