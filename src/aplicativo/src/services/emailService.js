import emailjs from '@emailjs/react-native';

const EMAILJS_SERVICE_ID = 'REMOVIDO_EMAILJS_SERVICE_ID';
const EMAILJS_PUBLIC_KEY = 'REMOVIDO_EMAILJS_PUBLIC_KEY';

function gerarCodigo() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function enviarCodigoEmail(email, usuario) {
  const codigo = gerarCodigo();

  await emailjs.send(
    EMAILJS_SERVICE_ID,
    'REMOVIDO_EMAILJS_TEMPLATE_CODIGO',
    {
      email: email,
      usuario: usuario,
      codigo_confirmacao: codigo,
    },
    { publicKey: EMAILJS_PUBLIC_KEY },
  );

  return codigo;
}

export async function enviarEmailContaConfirmada(email, usuario) {
  await emailjs.send(
    EMAILJS_SERVICE_ID,
    'REMOVIDO_EMAILJS_TEMPLATE_CONFIRMACAO',
    {
      email: email,
      usuario: usuario,
    },
    { publicKey: EMAILJS_PUBLIC_KEY },
  );
}

