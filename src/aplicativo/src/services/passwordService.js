import * as bcrypt from 'bcryptjs';

bcrypt.setRandomFallback((len) => {
  const fallback = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    fallback[i] = Math.floor(Math.random() * 256);
  }
  return fallback;
});

const SALT_ROUNDS = 10;

const isBcryptHash = (value) => {
  return (
    typeof value === 'string' &&
    /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(value)
  );
};

export const hashPassword = async (senha) => {
  if (senha === undefined || senha === null) {
    throw new Error('Senha inválida para hash');
  }

  const senhaTexto = String(senha);
  if (senhaTexto.length === 0) {
    throw new Error('Senha inválida para hash');
  }

  return bcrypt.hashSync(senhaTexto, SALT_ROUNDS);
};

export const comparePassword = async (senha, hash) => {
  if (senha === undefined || senha === null || !hash) return false;
  const senhaTexto = String(senha);

  if (isBcryptHash(hash)) {
    try {
      return bcrypt.compareSync(senhaTexto, hash);
    } catch (error) {
      return false;
    }
  }

  return senhaTexto === String(hash);
};

export const isLegacyPlainPassword = (hash) => {
  return typeof hash === 'string' && !isBcryptHash(hash);
};
