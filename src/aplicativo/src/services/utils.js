import axios from 'axios';

export const formatarTelefone = (valor) => {
  if (!valor) return '';

  let numero = valor.replace(/\D/g, '');

  numero = numero.slice(0, 11);

  if (numero.length <= 10) {
    numero = numero.replace(
      /^(\d{2})(\d)/g,
      '($1) $2'
    );

    numero = numero.replace(
      /(\d{4})(\d)/,
      '$1-$2'
    );
  } else {
    numero = numero.replace(
      /^(\d{2})(\d)/g,
      '($1) $2'
    );

    numero = numero.replace(
      /(\d{5})(\d)/,
      '$1-$2'
    );
  }

  return numero;
};

export const formatarCEP = (valor) => {
  if (!valor) return '';

  let cep = valor.replace(/\D/g, '');

  cep = cep.slice(0, 8);

  cep = cep.replace(
    /^(\d{5})(\d)/,
    '$1-$2'
  );

  return cep;
};

export const buscarEnderecoPorCEP = async (
  cep
) => {
  try {
    const cepLimpo = cep.replace(/\D/g, '');

    const response = await axios.get(
      `https://viacep.com.br/ws/${cepLimpo}/json/`
    );

    if (response.data.erro) {
      return null;
    }

    return {
      rua: response.data.logradouro,
      bairro: response.data.bairro,
      cidade: response.data.localidade,
      uf: response.data.uf,
    };
  } catch (error) {
    console.log(error);

    return null;
  }
};