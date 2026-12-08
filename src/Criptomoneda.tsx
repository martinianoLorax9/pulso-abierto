type CriptomonedaProps = {
  nombre: string;
  precio: number | null;
  favorita: boolean;
  onToggleFavorita: () => void;
}

function Criptomoneda({
  nombre,
  precio,
  favorita,
  onToggleFavorita
}: CriptomonedaProps) {
  return (
    <article>
      <h3>{nombre}</h3>

      <p>
        {precio === null
          ? 'Precio pendiente de consulta'
          : `Precio: ${precio.toLocaleString('en-US')} USD`}
      </p>

      <button onClick={onToggleFavorita}>
        {favorita ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      </button>
    </article>
  );
}

export default Criptomoneda;