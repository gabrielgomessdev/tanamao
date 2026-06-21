import { API_URL } from './api';

export async function listarEstoque() {
    try {

        const [
            produtosResponse,
            movimentacoesResponse,
        ] = await Promise.all([
            fetch(`${API_URL}/produtos`),

            fetch(
                `${API_URL}/movimentacoesEstoque`
            ),
        ]);

        if (
            !produtosResponse.ok ||
            !movimentacoesResponse.ok
        ) {
            throw new Error(
                'Erro ao buscar estoque'
            );
        }

        const produtos =
            await produtosResponse.json();

        const movimentacoes =
            await movimentacoesResponse.json();

        const produtosFormatados =
            produtos.map((item) => {

                const ultimaMovimentacao =
                    movimentacoes
                        .filter(
                            (mov) =>
                                Number(
                                    mov.produto_id
                                ) === Number(item.id)
                        )
                        .sort(
                            (a, b) =>
                                new Date(b.data) -
                                new Date(a.data)
                        )[0];

                return {
                    id: `produto-${item.id}`,

                    originalId: item.id,

                    id_prestador: item.id_prestador,

                    tipo: 'produto',

                    nome: item.nome,

                    codigo:
                        ultimaMovimentacao
                            ?.codigo ||
                        item.codigo ||
                        item.id.toString(),

                    estoque:
                        item.estoque || 0,

                    quantidade:
                        item.quantidade || 0,

                    valor: item.preco || 0,
                    
                    preco:
                        ultimaMovimentacao
                            ?.preco ||
                        item.preco ||
                        0,

                    local:
                        ultimaMovimentacao
                            ?.local ||
                            item.local ||
                        'Não informado',

                    disponivel_venda:
                        ultimaMovimentacao
                            ?.disponivel_venda ??
                        item.disponivel_venda,

                    imagem:
                        item.imagem,

                    categoria:
                        item.categoria,

                    descricao:
                        item.descricao,

                    marca:
                        item.marca || '',

                    embalagem:
                        item.embalagem || '',

                    peso:
                        item.peso || '',
                };
            });

        return produtosFormatados;

    } catch (error) {

        console.log(
            'Erro ao carregar estoque:',
            error
        );

        return [];
    }
}

export async function buscarProdutoPorId(id) {
    const response = await fetch(`${API_URL}/produtos/${id}`);

    if (!response.ok) {
        throw new Error('Produto não encontrado');
    }

    return await response.json();
}

export async function atualizarProduto(id, dados) {
    const response = await fetch(`${API_URL}/produtos/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(dados),
    });

    if (!response.ok) {
        throw new Error('Erro ao atualizar produto');
    }

    return await response.json();
}