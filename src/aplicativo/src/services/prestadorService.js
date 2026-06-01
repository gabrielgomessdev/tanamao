import { API_URL } from './api';

function somenteDigitos(valor = '') {
  return String(valor).replace(/\D/g, '');
}

function montarTipoServico(formData) {
  return formData.tipoServico === 'Outros'
    ? formData.outroTipoServico?.trim() || 'Outros'
    : formData.tipoServico;
}

export async function cadastrarPrestador(formData) {
  try {
    const email = formData.email?.trim();
    const documento = somenteDigitos(formData.cpfOuCnpj);
    const tipoServico = montarTipoServico(formData);
    const isPessoaJuridica = documento.length > 11;

    const usuarioExistenteResponse = await fetch(`${API_URL}/usuarios?email=${encodeURIComponent(email)}`);
    if (!usuarioExistenteResponse.ok) {
      throw new Error('Nao foi possivel validar o e-mail informado.');
    }

    const usuariosExistentes = await usuarioExistenteResponse.json();
    if (Array.isArray(usuariosExistentes) && usuariosExistentes.length > 0) {
      throw new Error('Ja existe uma conta cadastrada com este e-mail.');
    }

    const usuarioResponse = await fetch(`${API_URL}/usuarios`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome: formData.nome,
        email,
        senha: formData.senha,
        telefone: formData.telefone,
        tipo: 'prestador',
        ativo: true,
        data_cadastro: new Date().toISOString(),
      }),
    });

    if (!usuarioResponse.ok) {
      throw new Error('Erro ao cadastrar usuario prestador.');
    }

    const usuario = await usuarioResponse.json();

    const prestadorPayload = {
      id: Number(usuario.id),
      id_prestador: Number(usuario.id),
      id_usuario: Number(usuario.id),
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
      ativo: true,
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

    const rotaComplementar = isPessoaJuridica ? 'prestadoresPJ' : 'prestadoresPF';
    const payloadComplementar = isPessoaJuridica
      ? {
          id_empresario: Number(usuario.id),
          cnpj: documento,
          nome_fantasia: formData.nomeNegocio?.trim(),
          nome_responsavel: formData.nome?.trim(),
        }
      : {
          id_empresario: Number(usuario.id),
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

    return { sucesso: true, usuario, prestador, dadosComplementares };
  } catch (error) {
    console.error('Erro no cadastro de prestador:', error.message);
    return { sucesso: false, erro: error.message };
  }
}
