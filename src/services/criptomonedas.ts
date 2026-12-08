export interface CryptoPrices {
  bitcoin: {
    usd: number | null;
  };
  ethereum: {
    usd: number | null;
  };
  solana: {
    usd: number | null; 
  };
}

interface CryptoPriceIndividual {
  [id: string]: {
    usd: number;
  };
}

const API_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';

const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;

async function realizarSolicitud<T>(url: string):
Promise<T> {
  if (!API_KEY) {
    throw new Error('No se encontró la clave API.');
  }

  const response = await fetch(url, {
    headers: {
      'x-cg-demo-api-key': API_KEY,
    },
  });

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  return response.json() as
  Promise<T>;
}

export async function obtenerPrecios(): Promise<CryptoPrices> {
  return realizarSolicitud<CryptoPrices>(API_URL);
}

export async function obtenerPrecioIndividual(
  id: string
): Promise<number | null> {

const url =
  `https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd`;

  const datos = await
 realizarSolicitud<CryptoPriceIndividual>(url); 

  return datos[id]?.usd ?? null;
}