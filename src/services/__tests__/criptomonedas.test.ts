import { describe, it, expect, vi, afterEach } from 'vitest';
import { obtenerPrecios } from '../criptomonedas';

describe('Servicio de criptomonedas', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('obtiene correctamente los precios cuando la respuesta HTTP es exitosa', async () => {
    const datosSimulados = {
      bitcoin: { usd: 50000 },
      ethereum: { usd: 3000 },
      solana: { usd: 150 },
    };

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue(datosSimulados),
      })
    );

    const resultado = await obtenerPrecios();

    expect(resultado).toEqual(datosSimulados);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('genera un error cuando la respuesta HTTP no es exitosa', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    })
  );

  await expect(obtenerPrecios()).rejects.toThrow('Error HTTP: 500');

  expect(fetch).toHaveBeenCalledTimes(1);
});

});
