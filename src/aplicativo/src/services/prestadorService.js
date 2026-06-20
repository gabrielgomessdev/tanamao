import { API_URL } from './api';
import { enviarCodigoEmail, enviarEmailContaConfirmada } from './emailService';
import { hashPassword } from './passwordService';

const TEMPO_EXPIRACAO_CODIGO_MS = 10 * 60 * 1000;

function somenteDigitos(valor = '') {
  return String(valor).replace(/\D/g, '');
}

function montarTipoServico(formData) {
  return formData.tipoServico === 'Outros'
    ? formData.outroTipoServico?.trim() || 'Outros'
    : formData.tipoServico;
}

function gerarExpiracaoCodigo() {
  return new Date(Date.now() + TEMPO_EXPIRACAO_CODIGO_MS).toISOString();
}

async function buscarUsuarioPorEmail(email) {
  const response = await fetch(
    `${API_URL}/usuarios?email=${encodeURIComponent(email)}`
  );

  if (!response.ok) {
    throw new Error('Erro ao buscar usuario.');
  }

  const usuarios = await response.json();
  return usuarios[0];
}

export async function cadastrarPrestador(formData) {
  try {
    const email = formData.email?.trim();
    const documento = somenteDigitos(formData.cpfOuCnpj);
    const tipoServico = montarTipoServico(formData);
    const isPessoaJuridica = documento.length > 11;

    const usuarioExistente = await buscarUsuarioPorEmail(email);

    if (usuarioExistente) {
      throw new Error('Ja existe uma conta cadastrada com este e-mail.');
    }

    const codigoConfirmacao = await enviarCodigoEmail(email, formData.nome);
    const codigoExpiraEm = gerarExpiracaoCodigo();

    const senhaHash = await hashPassword(formData.senha);

    const usuarioResponse = await fetch(`${API_URL}/usuarios`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome: formData.nome,
        email,
        senha: senhaHash,
        telefone: formData.telefone,
        tipo: 'prestador',
        ativo: false,
        email_confirmado: false,
        codigo_confirmacao: codigoConfirmacao,
        codigo_confirmacao_expira_em: codigoExpiraEm,
        data_cadastro: new Date().toISOString(),
      }),
    });

    if (!usuarioResponse.ok) {
      throw new Error('Erro ao cadastrar usuario prestador.');
    }

    const usuario = await usuarioResponse.json();

    const prestadorPayload = {
      id: usuario.id,
      id_prestador: usuario.id,
      id_usuario: usuario.id,
      nome_negocio: formData.nomeNegocio?.trim(),
      nome_fantasia: formData.nomeNegocio?.trim(),
      ramo: tipoServico,
      tipo_servico: tipoServico,
      descricao: formData.descricaoServico?.trim(),
      descricao_servico: formData.descricaoServico?.trim(),
      atendimento_presencial: Boolean(formData.atendimentoPresencial),
      atendimento_online: Boolean(formData.atendimentoOnline),
      atendimento_domiciliar: Boolean(formData.atendimentoDomiciliar),
      cpf: isPessoaJuridica ? '' : documento,
      cnpj: isPessoaJuridica ? documento : '',
      foto: '',
      cidade: '',
      estado: '',
      avaliacao_media: 0,
      total_avaliacoes: 0,
      ativo: false,
      data_cadastro: new Date().toISOString(),
    };

    const prestadorResponse = await fetch(`${API_URL}/prestadores`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(prestadorPayload),
    });

    if (!prestadorResponse.ok) {
      throw new Error('Erro ao cadastrar os dados do prestador.');
    }

    const prestador = await prestadorResponse.json();

    const rotaComplementar = isPessoaJuridica
      ? 'prestadoresPJ'
      : 'prestadoresPF';

    const payloadComplementar = isPessoaJuridica
      ? {
          id_empresario: usuario.id,
          cnpj: documento,
          nome_fantasia: formData.nomeNegocio?.trim(),
          nome_responsavel: formData.nome?.trim(),
        }
      : {
          id_empresario: usuario.id,
          cpf: documento,
          nome_completo: formData.nome?.trim(),
          nome_negocio: formData.nomeNegocio?.trim(),
        };

    const complementarResponse = await fetch(`${API_URL}/${rotaComplementar}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payloadComplementar),
    });

    if (!complementarResponse.ok) {
      throw new Error('Erro ao cadastrar os dados complementares do prestador.');
    }

    const dadosComplementares = await complementarResponse.json();

    return {
      sucesso: true,
      usuario,
      prestador,
      dadosComplementares,
      codigoConfirmacao,
      codigoExpiraEm,
    };
  } catch (error) {
    console.error('Erro no cadastro de prestador:', error.message);
    return { sucesso: false, erro: error.message };
  }
}

export async function validarRegistro(email, codigoDigitado) {
  try {
    if (!email || !codigoDigitado) {
      throw new Error('E-mail ou codigo nao informado.');
    }

    const usuario = await buscarUsuarioPorEmail(email);

    if (!usuario) {
      throw new Error('Usuario nao encontrado.');
    }

    if (usuario.email_confirmado) {
      throw new Error('Esta conta ja foi confirmada.');
    }

    const codigoExpiraEm = usuario.codigo_confirmacao_expira_em
      ? new Date(usuario.codigo_confirmacao_expira_em).getTime()
      : null;

    if (codigoExpiraEm && codigoExpiraEm < Date.now()) {
      throw new Error('Codigo expirado. Solicite um novo codigo.');
    }

    if (String(usuario.codigo_confirmacao) !== String(codigoDigitado).trim()) {
      throw new Error('Codigo invalido.');
    }

    const updateResponse = await fetch(`${API_URL}/usuarios/${usuario.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ativo: true,
        email_confirmado: true,
        codigo_confirmacao: null,
        codigo_confirmacao_expira_em: null,
      }),
    });

    if (!updateResponse.ok) {
      throw new Error('Erro ao confirmar usuario.');
    }

    const usuarioAtualizado = await updateResponse.json();

    try {
      await enviarEmailContaConfirmada(
        usuarioAtualizado.email,
        usuarioAtualizado.nome
      );
    } catch (error) {
      console.warn(
        'Nao foi possivel enviar o e-mail final de confirmacao da conta:',
        error?.message || error
      );
    }

    return {
      sucesso: true,
      usuario: usuarioAtualizado,
    };
  } catch (error) {
    console.error('Erro ao validar o usuario:', error.message);
    return {
      sucesso: false,
      erro: error.message,
    };
  }
}

export async function reenviarCodigoPrestador(email) {
  try {
    if (!email) {
      throw new Error('E-mail nao informado.');
    }

    const usuario = await buscarUsuarioPorEmail(email);

    if (!usuario) {
      throw new Error('Usuario nao encontrado.');
    }

    if (usuario.email_confirmado) {
      throw new Error('Esta conta ja foi confirmada.');
    }

    const codigoConfirmacao = await enviarCodigoEmail(email, usuario.nome);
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
      throw new Error('Erro ao atualizar o codigo de confirmacao.');
    }

    const usuarioAtualizado = await updateResponse.json();

    return {
      sucesso: true,
      usuario: usuarioAtualizado,
      codigoExpiraEm,
    };
  } catch (error) {
    console.error('Erro ao reenviar o codigo:', error.message);
    return {
      sucesso: false,
      erro: error.message,
    };
  }
}
