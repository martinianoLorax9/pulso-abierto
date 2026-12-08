import { useState } from 'react'; 
import { z } from 'zod'; 
const esquemaFormulario = z.object({nombreCriptomoneda: z.string()
  .trim()
  .min(3, 'Ingresá al menos 3 caracteres.'),
  moneda: z.enum(['usd', 'eur', 'ars']), 
}); 
type ControlesConsultaProps = {
  onConsultar: () => void;
  cargando: boolean;
}

function ControlesConsulta({ onConsultar, cargando }: ControlesConsultaProps) {
const [nombreCriptomoneda, setNombreCriptomoneda] = useState(''); 
const [moneda,setMoneda] = useState('usd');
const [errores, setErrores] = useState<{
  nombreCriptomoneda?: string;
  moneda?: string;
}>({}); 

function manejarConsulta() {
  const resultado = esquemaFormulario.safeParse({
    nombreCriptomoneda,
    moneda,
  });

  if (!resultado.success) {
    const nuevosErrores: {
      nombreCriptomoneda?: string;
      moneda?: string;
    } = {};

    resultado.error.issues.forEach((issue) => {
      const campo = issue.path[0];

      if (campo === 'nombreCriptomoneda') {
        nuevosErrores.nombreCriptomoneda = issue.message;
      }

      if (campo === 'moneda') {
        nuevosErrores.moneda = 'Seleccioná una moneda válida.';
      }
    });

    setErrores(nuevosErrores);
    return;
  }

  setErrores({});
  onConsultar();
}

  return (
  <>
    <label htmlFor="nombreCriptomoneda">
  Nombre de la criptomoneda
</label>

<input
  id="nombreCriptomoneda"
  type="text"
  placeholder="Ej: Bitcoin"
  value={nombreCriptomoneda}
  onChange={(e) => setNombreCriptomoneda(e.target.value)}
  aria-invalid={Boolean(errores.nombreCriptomoneda)}
/>

{errores.nombreCriptomoneda && (
  <p role="alert">{errores.nombreCriptomoneda}</p>
)}
    <label htmlFor="moneda">
  Moneda de cotización
</label>

<select
  id="moneda"
  value={moneda}
  onChange={(e) => setMoneda(e.target.value)}
  aria-invalid={Boolean(errores.moneda)}
>
  <option value="usd">Dólares (USD)</option>
  <option value="eur">Euros (EUR)</option>
  <option value="ars">Pesos argentinos (ARS)</option>
</select>

{errores.moneda && (
  <p role="alert">{errores.moneda}</p>
)}

    <button onClick={manejarConsulta} disabled={cargando}>
      {cargando ? 'Consultando...' : 'Consultar precios'}
    </button>
  </>
);
}

export default ControlesConsulta; 