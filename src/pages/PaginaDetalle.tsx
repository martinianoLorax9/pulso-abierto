import { Link, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react'; 
import { obtenerPrecioIndividual } from '../services/criptomonedas'; 
import { useFavoritosStore } from '../store/favoritosStore';

function PaginaDetalle() {
  const { id } = useParams();
  const favorita = useFavoritosStore(
    (state) => 
      state.favoritos.includes(id ?? '')
  ); 
  const alternarFavorito =
  useFavoritosStore(
    (state) => state.alternarFavorito
  ); 
  const [precio, setPrecio] =
  useState<number | null>(null);
  const [cargando, setCargando] =
  useState(true); 
  useEffect(() => {
  let solicitudActiva = true;

  async function consultarPrecio() {
    setCargando(true);

    try {
      if (!id) {
        throw new Error('No se pudo realizar la consulta.');
      }

      const nuevoPrecio = await obtenerPrecioIndividual(id);

      if (solicitudActiva) {
        setPrecio(nuevoPrecio);
      }
    } catch (error) {
      if (solicitudActiva) {
        console.error(error);
      }
    } finally {
      if (solicitudActiva) {
        setCargando(false);
      }
    }
  }

  consultarPrecio();

  return () => {
    solicitudActiva = false;
  };
}, [id]);

  const criptomonedas = {
    bitcoin: 'Bitcoin',
    ethereum: 'Ethereum',
    solana: 'Solana',
  };

  const nombre = id
    ? criptomonedas[id as keyof typeof criptomonedas]
    : undefined;

  if (!nombre) {
    return <h2>La criptomoneda solicitada no existe.</h2>;
  }
  if (cargando) {
    return<p>Cargando precio...</p>
  }

  if (precio === null) {
    return <p>No se pudo obtener el precio de esta criptomoneda.</p>; 
  }

  return (
    <main>
      <h1>Detalle de {nombre}</h1>
      <button onClick={() => id &&
        alternarFavorito(id)}>
          {favorita ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        </button>
      <p>Precio actual: US$
        {precio.toLocaleString('es-AR')}
      </p>
      <Link to="/">
      Volver a la consulta
      </Link>
    </main>
  );
}

export default PaginaDetalle;