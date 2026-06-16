function pad(valor) {
  return String(valor).padStart(2, '0');
}

export function toDeviceISOString(valor = new Date()) {
  const data = valor instanceof Date ? valor : new Date(valor);

  if (Number.isNaN(data.getTime())) {
    return '';
  }

  const ano = data.getFullYear();
  const mes = pad(data.getMonth() + 1);
  const dia = pad(data.getDate());
  const hora = pad(data.getHours());
  const minuto = pad(data.getMinutes());
  const segundo = pad(data.getSeconds());

  const offsetMinutos = -data.getTimezoneOffset();
  const sinal = offsetMinutos >= 0 ? '+' : '-';
  const offsetAbs = Math.abs(offsetMinutos);
  const offsetHora = pad(Math.floor(offsetAbs / 60));
  const offsetMinuto = pad(offsetAbs % 60);

  return `${ano}-${mes}-${dia}T${hora}:${minuto}:${segundo}${sinal}${offsetHora}:${offsetMinuto}`;
}

export function formatarDataHoraDispositivo(valor) {
  if (!valor) return '';

  const data = valor instanceof Date ? valor : new Date(valor);

  if (!Number.isNaN(data.getTime())) {
    const dataFormatada = data.toLocaleDateString('pt-BR');
    const horaFormatada = data.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    return `${dataFormatada} às ${horaFormatada}h`;
  }

  const texto = String(valor);
  const [dataParte, horaParte] = texto.split('T');
  const partesData = dataParte?.split('-') || [];

  if (partesData.length !== 3) {
    return texto;
  }

  const [ano, mes, dia] = partesData;
  const horaFormatada = horaParte ? ` às ${horaParte.slice(0, 5)}h` : '';

  return `${dia}/${mes}/${ano}${horaFormatada}`;
}

export function formatarDataDispositivo(valor) {
  if (!valor) return '';

  const data = valor instanceof Date ? valor : new Date(valor);

  if (!Number.isNaN(data.getTime())) {
    return data.toLocaleDateString('pt-BR');
  }

  const texto = String(valor);
  const [dataParte] = texto.split('T');
  const partesData = dataParte?.split('-') || [];

  if (partesData.length !== 3) {
    return texto;
  }

  const [ano, mes, dia] = partesData;
  return `${dia}/${mes}/${ano}`;
}
