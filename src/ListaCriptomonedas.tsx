import { useState } from 'react'; 
import { Link } from 'react-router-dom'; 
import Criptomoneda from './Criptomoneda';
import { useFavoritosStore } from './store/favoritosStore'; 

type CriptomonedaItem = {
  id: string;
  nombre: string;
  precio: number | null;
}

type ListaCriptomonedasProps = {
  criptomonedas: CriptomonedaItem[];
}

function ListaCriptomonedas({ criptomonedas }: ListaCriptomonedasProps) {
   const [busqueda, setBusqueda] = useState('');

const favoritos = useFavoritosStore((state) => state.favoritos);

const alternarFavorito = useFavoritosStore(
  (state) => state.alternarFavorito
);


    const criptomonedasFiltradas = criptomonedas.filter((cripto)=> 
    cripto.nombre.toLowerCase().includes
(busqueda.toLowerCase())); 
const cantidadResultados = criptomonedasFiltradas.length; 

  return (
    <>
    <input
      type="text"
      placeholder="Buscar criptomoneda..."
      value={busqueda}
      onChange={(e) => setBusqueda(e.target.value)}
    />

    <p>
      Cantidad de resultados: {cantidadResultados}
    </p>

    {criptomonedasFiltradas.map((cripto) => (
  <div key={cripto.id}>
    <Link to={`/criptomonedas/${cripto.id}`}>
      Ver detalle de {cripto.nombre}
    </Link>

    <Criptomoneda
    nombre={cripto.nombre}
    precio={cripto.precio}

    favorita={favoritos.includes(cripto.id)}
    onToggleFavorita={() =>
      alternarFavorito(cripto.id)
    }
    /> 
  </div>
))}
  </>
);
}; 

export default ListaCriptomonedas;
