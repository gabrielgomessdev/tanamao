import { API_URL } from './api';

export async function listarCategorias() {
  const response = await fetch(`${API_URL}/categorias?_sort=ordem&_order=asc`);

  if (!response.ok) {
    throw new Error('Nao foi possivel carregar as categorias.');
  }

  return response.json();
}
