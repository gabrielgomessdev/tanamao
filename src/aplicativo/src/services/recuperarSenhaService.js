import { API_URL } from './api';
import { enviarCodigoEmail } from './emailService';
import { hashPassword } from './passwordService';

const TEMPO_EXPIRACAO_CODIGO_MS = 10 * 60 * 1000;

const DEV_BYPASS_ANY_CODE = true;

function gerarCodigoLocal() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

const gerarExpiracaoCodigo = () =>
  new Date(Date.now() + TEMPO_EXPIRACAO_CODIGO_MS).toISOString();

const buscarUsuarioPorEmail = async (email) => {
  const response = await fetch(
    `${API_URL}/usuarios?email=${encodeURIComponent(email)}`
  );

  if (!response.ok) {
    throw new Error('Erro ao buscar usuário.');
  }

  const usuarios = await response.json();
  return usuarios[0];
};

export async function enviarCodigoRecuperacaoSenha(email) {
  if (!email?.trim()) {
    return { sucesso: false, erro: 'E-mail não informado.' };
  }

  try {
    const usuario = await buscarUsuarioPorEmail(email.trim());
    if (!usuario) {
      return { sucesso: false, erro: 'E-mail não cadastrado.' };
    }

    const nomeUsuario = usuario.nome || usuario.nome_fantasia || usuario.email;
    const codigoConfirmacao = DEV_BYPASS_ANY_CODE
      ? gerarCodigoLocal()
      : await enviarCodigoEmail(email.trim(), nomeUsuario);
    const codigoExpiraEm = gerarExpiracaoCodigo();

    const updateResponse = await fetch(`${API_URL}/usuarios/${usuario.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        codigo_confirmacao: codigoConfirmacao,
        codigo_confirmacao_expira_em: codigoExpiraEm,
      }),
    });

    if (!updateResponse.ok) {
      return { sucesso: false, erro: 'Erro ao salvar o código de recuperação.' };
    }

    const usuarioAtualizado = await updateResponse.json();

    return {
      sucesso: true,
      usuario: usuarioAtualizado,
      codigoExpiraEm,
    };
  } catch (error) {
    console.error('enviarCodigoRecuperacaoSenha error:', error);
    return {
      sucesso: false,
      erro: error?.message || 'Erro ao enviar código de recuperação.',
    };
  }
}

export async function reenviarCodigoRecuperacaoSenha(email) {
  if (!email?.trim()) {
    return { sucesso: false, erro: 'E-mail não informado.' };
  }

  try {
    const usuario = await buscarUsuarioPorEmail(email.trim());
    if (!usuario) {
      return { sucesso: false, erro: 'E-mail não cadastrado.' };
    }

    const nomeUsuario = usuario.nome || usuario.nome_fantasia || usuario.email;
    const codigoConfirmacao = DEV_BYPASS_ANY_CODE
      ? gerarCodigoLocal()
      : await enviarCodigoEmail(email.trim(), nomeUsuario);
    const codigoExpiraEm = gerarExpiracaoCodigo();

    const updateResponse = await fetch(`${API_URL}/usuarios/${usuario.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        codigo_confirmacao: codigoConfirmacao,
        codigo_confirmacao_expira_em: codigoExpiraEm,
      }),
    });

    if (!updateResponse.ok) {
      return { sucesso: false, erro: 'Erro ao atualizar o código de recuperação.' };
    }

    const usuarioAtualizado = await updateResponse.json();

    return {
      sucesso: true,
      usuario: usuarioAtualizado,
      codigoExpiraEm,
    };
  } catch (error) {
    return {
      sucesso: false,
      erro: error?.message || 'Erro ao reenviar código de recuperação.',
    };
  }
}

export async function validarCodigoRecuperacaoSenha(email, codigoDigitado) {
  if (!email?.trim() || !codigoDigitado?.trim()) {
    return { sucesso: false, erro: 'E-mail ou código não informado.' };
  }

  const usuario = await buscarUsuarioPorEmail(email.trim());
  if (!usuario) {
    return { sucesso: false, erro: 'E-mail não cadastrado.' };
  }

  const codigoExpiraEm = usuario.codigo_confirmacao_expira_em
    ? new Date(usuario.codigo_confirmacao_expira_em).getTime()
    : null;

  if (codigoExpiraEm && codigoExpiraEm < Date.now()) {
    return { sucesso: false, erro: 'Código expirado. Solicite um novo código.' };
  }

  if (DEV_BYPASS_ANY_CODE) {
    return { sucesso: true, usuario };
  }

  if (String(usuario.codigo_confirmacao).trim() !== String(codigoDigitado).trim()) {
    return { sucesso: false, erro: 'Código inválido.' };
  }

  return { sucesso: true, usuario };
}

export async function redefinirSenhaComCodigo(email, codigo, novaSenha) {
  if (!novaSenha?.trim()) {
    return { sucesso: false, erro: 'Nova senha não informada.' };
  }

  const validacao = await validarCodigoRecuperacaoSenha(email, codigo);
  if (!validacao.sucesso) {
    return validacao;
  }

  const usuario = validacao.usuario;
  const senhaHash = await hashPassword(novaSenha.trim());

  const updateResponse = await fetch(`${API_URL}/usuarios/${usuario.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      senha: senhaHash,
      codigo_confirmacao: null,
      codigo_confirmacao_expira_em: null,
    }),
  });

  if (!updateResponse.ok) {
    return { sucesso: false, erro: 'Erro ao redefinir a senha.' };
  }

  const usuarioAtualizado = await updateResponse.json();

  return {
    sucesso: true,
    usuario: usuarioAtualizado,
  };
}
