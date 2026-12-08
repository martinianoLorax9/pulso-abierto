import { render, screen } from '@testing-library/react';
import  userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import App from '../App'; 
import { MemoryRouter } from 'react-router-dom';
import { obtenerPrecios } from '../services/criptomonedas';

vi.mock('../services/criptomonedas', () => ({
  obtenerPrecios: vi.fn(),
}));
describe('Consulta de datos', () => {
  it('muestra los precios después de una consulta exitosa', async () => {
    const user = userEvent.setup();

    vi.mocked(obtenerPrecios).mockResolvedValue({
      bitcoin: { usd: 50000 },
      ethereum: { usd: 3000 },
      solana: { usd: 150 },
    });

    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    await user.type(
      screen.getByRole('textbox', {
        name: 'Nombre de la criptomoneda',
      }),
      'Bitcoin'
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Consultar precios',
      })
    );

    expect(
      await screen.findByText('Precio: 50,000 USD')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Precio: 3,000 USD')
    ).toBeInTheDocument();
  });

  it('muestra un mensaje cuando no hay cotizaciones disponibles', async () => {
  const user = userEvent.setup();

  vi.mocked(obtenerPrecios).mockResolvedValue({
    bitcoin: { usd: null },
    ethereum: { usd: null },
    solana: { usd: null },
  });

  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  await user.type(
    screen.getByRole('textbox', {
      name: 'Nombre de la criptomoneda',
    }),
    'Bitcoin'
  );

  await user.click(
    screen.getByRole('button', {
      name: 'Consultar precios',
    })
  );

  expect(
    await screen.findByText('No hay cotizaciones disponibles.')
  ).toBeInTheDocument();
});

it('muestra un mensaje cuando ocurre un error en la consulta', async () => {
  const user = userEvent.setup();

  vi.mocked(obtenerPrecios).mockRejectedValue(
    new Error('Error de conexión con el servidor.')
  );

  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  await user.type(
    screen.getByRole('textbox', {
      name: 'Nombre de la criptomoneda',
    }),
    'Bitcoin'
  );

  await user.click(
    screen.getByRole('button', {
      name: 'Consultar precios',
    })
  );

  expect(
    await screen.findByRole('alert')
  ).toHaveTextContent('Error de conexión con el servidor.');
});

it('permite volver a intentar la consulta después de un error', async () => {
  const user = userEvent.setup();

  vi.mocked(obtenerPrecios)
    .mockRejectedValueOnce(new Error('Error de conexión.'))
    .mockResolvedValueOnce({
      bitcoin: { usd: 50000 },
      ethereum: { usd: 3000 },
      solana: { usd: 150 },
    });

  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  await user.type(
    screen.getByRole('textbox', {
      name: 'Nombre de la criptomoneda',
    }),
    'Bitcoin'
  );

  await user.click(
    screen.getByRole('button', {
      name: 'Consultar precios',
    })
  );

  await screen.findByRole('alert');

  await user.click(
    screen.getByRole('button', {
      name: 'Volver a intentar',
    })
  );

  expect(
    await screen.findByText('Precio: 50,000 USD')
  ).toBeInTheDocument();

  expect(obtenerPrecios).toHaveBeenCalledTimes(2);
});


});