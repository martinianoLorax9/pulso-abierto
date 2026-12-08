import Criptomoneda from "../../Criptomoneda"; 
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';

describe('Componente Criptomoneda', () => {
  it('permite agregar y quitar una criptomoneda de favoritos', async () => {
    const user = userEvent.setup();
    const alternarFavorita = vi.fn();

    const { rerender } = render(
      <Criptomoneda
        nombre="Bitcoin"
        precio={50000}
        favorita={false}
        onToggleFavorita={alternarFavorita}
      />
    );

    const boton = screen.getByRole('button', {
      name: 'Agregar a favoritos',
    });

    await user.click(boton);

    expect(alternarFavorita).toHaveBeenCalledTimes(1);

    rerender(
      <Criptomoneda
        nombre="Bitcoin"
        precio={50000}
        favorita={true}
        onToggleFavorita={alternarFavorita}
      />
    );

    expect(
      screen.getByRole('button', {
        name: 'Quitar de favoritos',
      })
    ).toBeInTheDocument();
  });
});
