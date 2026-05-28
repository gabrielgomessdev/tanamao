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

                    valor:
                        ultimaMovimentacao
                            ?.preco ||
                        item.preco ||
                        0,

                    preco:
                        ultimaMovimentacao
                            ?.preco ||
                        item.preco ||
                        0,

                    local:
                        ultimaMovimentacao
                            ?.local ||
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
                        ultimaMovimentacao?.marca || '',

                    embalagem:
                        ultimaMovimentacao?.embalagem || '',

                    peso:
                        ultimaMovimentacao?.peso || '',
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