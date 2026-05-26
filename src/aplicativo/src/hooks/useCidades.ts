import { useState, useCallback } from 'react';

type Cidade = { id: number; nome: string };

export function useCidades() {
  const [cidades, setCidades] = useState<Cidade[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(false);

  const buscarCidades = useCallback(async (siglaEstado: string) => {
    if (!siglaEstado) return;
    setCarregando(true);
    setErro(false);
    setCidades([]);
    try {
      const response = await fetch(
        `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${siglaEstado}/municipios?orderBy=nome`
      );
      if (!response.ok) throw new Error();
      const data: Cidade[] = await response.json();
      setCidades(data);
    } catch {
      setErro(true);
    } finally {
      setCarregando(false);
    }
  }, []);

  const limparCidades = useCallback(() => {
    setCidades([]);
    setErro(false);
  }, []);

  return { cidades, carregando, erro, buscarCidades, limparCidades };
}