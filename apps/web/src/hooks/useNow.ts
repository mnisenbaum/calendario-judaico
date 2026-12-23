import { useEffect, useState } from 'react';

/**
 * Atualiza o timestamp atual a cada 30 segundos para manter o banner pós-Shkiá
 * e a contagem regressiva do próximo Zman sempre atualizados.
 */
export function useNow(intervalMs: number = 30_000): number {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);

  return nowMs;
}
