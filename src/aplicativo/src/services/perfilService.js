import { API_URL } from './api';
import { comparePassword, hashPassword } from './passwordService';

export const buscarPerfilCompleto = async (
  usuarioId
) => {
  const responseUsuario = await fetch(
    `${API_URL}/usuarios/${usuarioId}`
  );

  const usuario = await responseUsuario.json();

  let dadosExtras = {};

  if (usuario.tipo === 'cliente') {
    const responseCliente = await fetch(
      `${API_URL}/clientes?id_usuario=${usuario.id}`
    );

    const cliente = await responseCliente.json();

    dadosExtras = cliente[0] || {};
  }

  if (usuario.tipo === 'prestador') {
    const responsePrestador = await fetch(
      `${API_URL}/prestadores?id_usuario=${usuario.id}`
    );

    const prestador = await responsePrestador.json();

    dadosExtras = prestador[0] || {};
  }

  return {
    ...usuario,
    ...dadosExtras,
  };
};

export const buscarNomeUsuario = async (usuarioId) => {
  const response = await fetch(`${API_URL}/usuarios/${usuarioId}`);
  if (!response.ok) {
    throw new Error('Erro ao buscar usuário.');
  }

  const usuario = await response.json();
  return usuario.nome || usuario.nome_fantasia || 'Prestador';
};

export const atualizarPerfil = async (
  usuarioId,
  dados
) => {
  const responseUsuario = await fetch(
    `${API_URL}/usuarios/${usuarioId}`
  );

  const usuario = await responseUsuario.json();

  await fetch(`${API_URL}/usuarios/${usuarioId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      nome: dados.nome,
      email: dados.email,
      telefone: dados.telefone,
    }),
  });

  if (usuario.tipo === 'cliente') {
    const responseCliente = await fetch(
      `${API_URL}/clientes?id_usuario=${usuarioId}`
    );

    const clientes = await responseCliente.json();

    const clienteExistente = clientes[0];

    const dadosCliente = {
      cidade: dados.endereco?.cidade || '',
      estado: dados.endereco?.uf || '',
      cep: dados.endereco?.cep || '',
      rua: dados.endereco?.rua || '',
      numero: dados.endereco?.numero || '',
      bairro: dados.endereco?.bairro || '',
      foto: dados.foto || '',
    };

    if (clienteExistente) {
      await fetch(
        `${API_URL}/clientes/${clienteExistente.id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type':
              'application/json',
          },
          body: JSON.stringify(dadosCliente),
        }
      );
    } else {
      await fetch(`${API_URL}/clientes`, {
        method: 'POST',
        headers: {
          'Content-Type':
            'application/json',
        },
        body: JSON.stringify({
          id_usuario: usuarioId,
          ...dadosCliente,
        }),
      });
    }
  }

  if (usuario.tipo === 'prestador') {
    const responsePrestador = await fetch(
      `${API_URL}/prestadores?id_usuario=${usuarioId}`
    );

    const prestadores =
      await responsePrestador.json();

    const prestadorExistente =
      prestadores[0];

    const dadosPrestador = {
      cidade: dados.endereco?.cidade || '',
      estado: dados.endereco?.uf || '',
      cep: dados.endereco?.cep || '',
      rua: dados.endereco?.rua || '',
      numero: dados.endereco?.numero || '',
      bairro: dados.endereco?.bairro || '',
      foto: dados.foto || '',
    };

    if (prestadorExistente) {
      await fetch(
        `${API_URL}/prestadores/${prestadorExistente.id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type':
              'application/json',
          },
          body: JSON.stringify(
            dadosPrestador
          ),
        }
      );
    } else {
      await fetch(`${API_URL}/prestadores`, {
        method: 'POST',
        headers: {
          'Content-Type':
            'application/json',
        },
        body: JSON.stringify({
          id_usuario: usuarioId,
          ...dadosPrestador,
        }),
      });
    }
  }
};

export const atualizarFotoPerfil = async (
  usuarioId,
  tipo,
  foto
) => {
  const rota =
    tipo === 'cliente' ? 'clientes' : 'prestadores';

  const response = await fetch(
    `${API_URL}/${rota}?id_usuario=${usuarioId}`
  );

  const dados = await response.json();

  const registro = dados[0];

  const payload = { foto };

  if (registro) {
    await fetch(
      `${API_URL}/${rota}/${registro.id}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      }
    );
  } else {
    await fetch(`${API_URL}/${rota}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id_usuario: usuarioId,
        ...payload,
      }),
    });
  }
};

export const alterarSenha = async (
  usuarioId,
  senhaAtual,
  novaSenha
) => {
  const response = await fetch(
    `${API_URL}/usuarios/${usuarioId}`
  );

  const usuario = await response.json();

  const senhaValida = await comparePassword(senhaAtual, usuario.senha);
  if (!senhaValida) {
    throw new Error('Senha atual incorreta');
  }

  const novaSenhaHash = await hashPassword(novaSenha);

  await fetch(
    `${API_URL}/usuarios/${usuarioId}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        senha: novaSenhaHash,
      }),
    }
  );

  return true;
};