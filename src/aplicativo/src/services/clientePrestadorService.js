import { API_URL } from './api';

export async function listarClientesPrestador(
    prestadorId
) {

    try {

        const [
            solicitacoesResponse,
            ordensResponse,
            usuariosResponse,
        ] = await Promise.all([
            fetch(
                `${API_URL}/solicitacoesServico`
            ),

            fetch(
                `${API_URL}/ordensServico`
            ),

            fetch(
                `${API_URL}/usuarios`
            ),
        ]);

        const solicitacoes =
            await solicitacoesResponse.json();

        const ordens =
            await ordensResponse.json();

        const usuarios =
            await usuariosResponse.json();

        const clientesMap =
            new Map();

        solicitacoes.forEach((item) => {

            if (
                Number(item.id_prestador) ===
                Number(prestadorId)
            ) {

                const cliente =
                    usuarios.find(
                        (user) =>
                            Number(user.id) ===
                            Number(item.id_cliente)
                    );

                if (cliente) {

                    clientesMap.set(
                        `${cliente.id}-${item.servico}`,
                        {
                            id: `${cliente.id}-${item.servico}`,

                            nome: cliente.nome,

                            email: cliente.email,

                            telefone:
                                cliente.telefone,

                            servico:
                                item.servico,

                            status:
                                item.status ||
                                'Solicitação',
                        }
                    );
                }
            }
        });

        ordens.forEach((item) => {

            if (
                Number(item.id_prestador) ===
                Number(prestadorId)
            ) {

                const cliente =
                    usuarios.find(
                        (user) =>
                            Number(user.id) ===
                            Number(item.id_cliente)
                    );

                if (cliente) {

                    clientesMap.set(
                        `${cliente.id}-${item.servico}`,
                        {
                            id: `${cliente.id}-${item.servico}`,

                            nome: cliente.nome,

                            email: cliente.email,

                            telefone:
                                cliente.telefone,

                            servico:
                                item.servico,

                            status:
                                item.status ||
                                'Ordem de serviço',
                        }
                    );
                }
            }
        });

        return Array.from(
            clientesMap.values()
        );

    } catch (error) {

        console.log(error);

        return [];
    }
}