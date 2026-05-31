import { API_URL } from './api';

export async function listarServicos() {
  const response = await fetch(`${API_URL}/servicos`);
  if (!response.ok) throw new Error('Não foi possível carregar os serviços.');
  return response.json();
}

export async function listarServicosRecomendados(servicosInteresse) {
  const response = await fetch(`${API_URL}/servicos`);
  if (!response.ok) throw new Error('Não foi possível carregar os serviços.');
  const todos = await response.json();

  if (!servicosInteresse || servicosInteresse.length === 0) return todos;

  return todos.filter(s =>
    servicosInteresse.some(interesse =>
      s.ramo?.toLowerCase().includes(interesse.toLowerCase()) ||
      interesse.toLowerCase().includes(s.ramo?.toLowerCase())
    )
  );
}

export async function buscarDadosCliente(idUsuario) {
  const response = await fetch(`${API_URL}/clientes?id_usuario=${idUsuario}`);
  if (!response.ok) throw new Error('Não foi possível carregar os dados do cliente.');
  const data = await response.json();
  return data[0] ?? null;
}