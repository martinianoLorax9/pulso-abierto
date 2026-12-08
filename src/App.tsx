import { useState, useRef } from 'react'; 
import ControlesConsulta from './ControlesConsulta';
import EstadoConsulta from './EstadoConsulta';
import ListaCriptomonedas from './ListaCriptomonedas'; 
import { obtenerPrecios, type
  CryptoPrices } from './services/criptomonedas';  

const criptomonedas = [
  {
    id: 'bitcoin', nombre: 'Bitcoin'
  },
  {
    id: 'ethereum', nombre: 'Ethereum'
  },
  {
    id: 'solana', nombre: 'Solana'
  },
]

function App () {
  const solicitudActual = useRef(0); 
  const [precios, setPrecios] = useState<CryptoPrices | null>(null); 
  const [cargando, setCargando] = useState(false); 
  const [error, setError] = useState<string | null>(null); 
  const [consultado, setConsultado] = useState(false); 
  
  
async function consultarPrecios() {
  const numeroSolicitud = ++solicitudActual.current;

  setCargando(true);
  setError(null);

  try {
    const datos = await obtenerPrecios();

    if (numeroSolicitud === solicitudActual.current) {
      setPrecios(datos);
    }
  } catch (error) {
    if (numeroSolicitud === solicitudActual.current) {
      setError(
        error instanceof Error
          ? error.message
          : 'Ocurrió un error inesperado.'
      );
    }
  } finally {
    if (numeroSolicitud === solicitudActual.current) {
      setCargando(false);
      setConsultado(true);
    }
  }
}


  const hayDatos = 
  precios !== null &&
  Object.values(precios).some(
    (cripto) => typeof cripto.usd === 
    'number'
  ); 


  return (
    <main>
      <header>
        <h1>Pulso Abierto</h1>
        <p>Consulta el precio de las principales Criptomonedas</p>
      </header>

      <section>
        <h2>Precios en dólares(USD)</h2>
        
        <ControlesConsulta onConsultar={consultarPrecios}
        cargando={cargando}
        />

        <EstadoConsulta cargando={cargando}
        error={error}
        consultado={consultado}
       hayDatos={hayDatos}
        onReintentar={consultarPrecios}
        />

        <ListaCriptomonedas
        criptomonedas={criptomonedas.map((cripto) => ({
          id: cripto.id, 
          nombre: cripto.nombre,
          precio: precios?.[cripto.id as keyof CryptoPrices]?.usd ?? null,
        } ))} 
        /> 

      </section>
      
    </main>
  )
}

export default App 