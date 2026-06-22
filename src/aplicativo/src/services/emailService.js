import emailjs from '@emailjs/react-native';

const EMAILJS_SERVICE_ID = 'service_2j1cd18';
const EMAILJS_PUBLIC_KEY = '0xn_A70pGzuSs287W';

function gerarCodigo() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function enviarCodigoEmail(email, usuario) {
  const codigo = gerarCodigo();

  await emailjs.send(
    EMAILJS_SERVICE_ID,
    'template_otgxkul',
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
    'template_w43p9ea',
    {
      email: email,
      usuario: usuario,
    },
    { publicKey: EMAILJS_PUBLIC_KEY },
  );
}

