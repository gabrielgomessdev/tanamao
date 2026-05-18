export const STATUS = {
  PENDENTE: "Pendente",
  RECEBIDO: "Recebido",
  PAGO: "Pago",
};

export const TIPOS = {
  RECEBER: "receber",
  PAGAR: "pagar",
};

export const MESES_COMPLETOS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export const MESES_CURTOS = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

export function obterDataMovimentacao(item) {
  if (!item?.vencimento) return null;

  const data = new Date(item.vencimento);
  return Number.isNaN(data.getTime()) ? null : data;
}

export function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function formatarNumeroMoeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function normalizarValor(valor) {
  if (typeof valor === "number") return valor;

  const textoOriginal = String(valor || "").trim();
  const texto = textoOriginal.includes(",")
    ? textoOriginal.replace(/\./g, "").replace(",", ".")
    : textoOriginal;

  const numero = Number(texto);
  return Number.isFinite(numero) ? numero : NaN;
}

export function obterAnosDisponiveis(movimentacoes) {
  const anos = movimentacoes
    .map((item) => obterDataMovimentacao(item)?.getFullYear())
    .filter(Boolean);

  const anoAtual = new Date().getFullYear();
  const unicos = Array.from(new Set([...anos, anoAtual]));

  return unicos.sort((a, b) => b - a);
}

export function obterCategorias(movimentacoes) {
  return Array.from(
    new Set(
      movimentacoes
        .map((item) => String(item.categoria || "").trim())
        .filter(Boolean)
    )
  ).sort((a, b) => a.localeCompare(b, "pt-BR"));
}

export function obterStatusFinal(item) {
  if (item?.tipo === TIPOS.RECEBER) return STATUS.RECEBIDO;
  if (item?.tipo === TIPOS.PAGAR) return STATUS.PAGO;
  return STATUS.PENDENTE;
}

export function isPendente(item) {
  return item?.status === STATUS.PENDENTE;
}

export function isConcluida(item) {
  return item?.status === STATUS.RECEBIDO || item?.status === STATUS.PAGO;
}

export function isVencida(item, hoje = new Date()) {
  const data = obterDataMovimentacao(item);

  if (!data || !isPendente(item)) return false;

  const inicioHoje = new Date(
    hoje.getFullYear(),
    hoje.getMonth(),
    hoje.getDate(),
    0,
    0,
    0,
    0
  );

  return data.getTime() < inicioHoje.getTime();
}

export function filtrarMovimentacoes(
  movimentacoes,
  {
    ano = null,
    mes = null,
    tipo = "todos",
    status = "todos",
    categoria = "todas",
    busca = "",
  } = {}
) {
  const termoBusca = String(busca || "").trim().toLowerCase();

  return movimentacoes.filter((item) => {
    const data = obterDataMovimentacao(item);
    if (!data) return false;

    const matchAno = ano === null || data.getFullYear() === ano;
    const matchMes = mes === null || data.getMonth() === mes;
    const matchTipo = tipo === "todos" || item.tipo === tipo;
    const matchCategoria =
      categoria === "todas" ||
      String(item.categoria || "").trim() === categoria;

    const matchStatus =
      status === "todos" ||
      (status === "pendente" && isPendente(item)) ||
      (status === "concluido" && isConcluida(item)) ||
      (status === "vencido" && isVencida(item));

    const texto = `${item.titulo || ""} ${item.categoria || ""}`.toLowerCase();
    const matchBusca = !termoBusca || texto.includes(termoBusca);

    return (
      matchAno &&
      matchMes &&
      matchTipo &&
      matchStatus &&
      matchCategoria &&
      matchBusca
    );
  });
}

export function ordenarPorData(movimentacoes, direcao = "desc") {
  return [...movimentacoes].sort((a, b) => {
    const dataA = obterDataMovimentacao(a)?.getTime() || 0;
    const dataB = obterDataMovimentacao(b)?.getTime() || 0;

    return direcao === "asc" ? dataA - dataB : dataB - dataA;
  });
}

export function calcularResumo(movimentacoes) {
  return movimentacoes.reduce(
    (acc, item) => {
      const valor = Number(item.valor) || 0;
      const pendente = isPendente(item);

      if (item.tipo === TIPOS.RECEBER) {
        acc.totalReceber += valor;

        if (pendente) {
          acc.aReceber += valor;
        } else {
          acc.recebido += valor;
        }
      }

      if (item.tipo === TIPOS.PAGAR) {
        acc.totalPagar += valor;

        if (pendente) {
          acc.aPagar += valor;
        } else {
          acc.pago += valor;
        }
      }

      if (isVencida(item)) {
        acc.vencido += valor;
      }

      acc.previsto = acc.aReceber - acc.aPagar;
      acc.realizado = acc.recebido - acc.pago;
      acc.saldoGeral = acc.totalReceber - acc.totalPagar;

      return acc;
    },
    {
      totalReceber: 0,
      totalPagar: 0,
      aReceber: 0,
      aPagar: 0,
      recebido: 0,
      pago: 0,
      vencido: 0,
      previsto: 0,
      realizado: 0,
      saldoGeral: 0,
    }
  );
}

export function calcularFluxoMensal(movimentacoes, ano) {
  const receitas = new Array(12).fill(0);
  const despesas = new Array(12).fill(0);
  const saldo = new Array(12).fill(0);

  movimentacoes.forEach((item) => {
    const data = obterDataMovimentacao(item);
    if (!data || data.getFullYear() !== ano) return;

    const mes = data.getMonth();
    const valor = Number(item.valor) || 0;

    if (item.tipo === TIPOS.RECEBER) {
      receitas[mes] += valor;
    }

    if (item.tipo === TIPOS.PAGAR) {
      despesas[mes] += valor;
    }

    saldo[mes] = receitas[mes] - despesas[mes];
  });

  return { receitas, despesas, saldo };
}

export function calcularPorCategoria(movimentacoes) {
  const mapa = {};

  movimentacoes.forEach((item) => {
    const categoria = String(item.categoria || "").trim() || "Sem categoria";
    const valor = Number(item.valor) || 0;

    if (!mapa[categoria]) {
      mapa[categoria] = {
        categoria,
        receber: 0,
        pagar: 0,
        saldo: 0,
      };
    }

    if (item.tipo === TIPOS.RECEBER) mapa[categoria].receber += valor;
    if (item.tipo === TIPOS.PAGAR) mapa[categoria].pagar += valor;

    mapa[categoria].saldo = mapa[categoria].receber - mapa[categoria].pagar;
  });

  return Object.values(mapa).sort(
    (a, b) =>
      Math.abs(b.receber) +
      Math.abs(b.pagar) -
      (Math.abs(a.receber) + Math.abs(a.pagar))
  );
}
