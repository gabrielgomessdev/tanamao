import { API_URL } from './api';

export async function cadastrarCliente(formData) {
    try {
        // 1. Cria o usuário base
        const usuarioResponse = await fetch(`${API_URL}/usuarios`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nome: formData.nome,
                email: formData.email,
                senha: formData.senha,
                telefone: formData.telefone,
                tipo: 'cliente',
                ativo: true,
                data_cadastro: new Date().toISOString(),
            }),
        });

        console.log('Status usuário:', usuarioResponse.status);
        if (!usuarioResponse.ok) throw new Error('Erro ao cadastrar usuário.');
        const usuario = await usuarioResponse.json();

        // 2. Cria o cliente vinculado ao usuário
        const clienteResponse = await fetch(`${API_URL}/clientes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id_usuario: usuario.id,
                id_cliente: usuario.id,
                cpf: formData.cpfOuCnpj,
                cidade: formData.cidade,
                estado: formData.estado,
                servicos_interesse: formData.servicosInteresse,
                modalidade_presencial: formData.modalidadePresencial,
                modalidade_online: formData.modalidadeOnline,
                modalidade_domiciliar: formData.modalidadeDomiciliar,
                observacoes: formData.observacoes,
            }),
        });

        if (!clienteResponse.ok) throw new Error('Erro ao cadastrar cliente.');
        const cliente = await clienteResponse.json();

        return { sucesso: true, usuario, cliente };
    } catch (error) {
        console.error('Erro no cadastro:', error.message);
        return { sucesso: false, erro: error.message };
    }
}