import { API_URL } from './api';

export async function listarCategorias() {
  const response = await fetch(`${API_URL}/categorias`);

  if (!response.ok) {
    throw new Error('Nao foi possivel carregar as categorias.');
  }

  const categorias = await response.json();

  return Array.isArray(categorias)
    ? [...categorias].sort((a, b) => (Number(a?.ordem) || 0) - (Number(b?.ordem) || 0))
    : [];
}
