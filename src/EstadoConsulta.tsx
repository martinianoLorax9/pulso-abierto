type EstadoConsultaProps = {
  cargando: boolean;
  error: string | null;
  consultado: boolean;
  hayDatos: boolean; 
  onReintentar: () => void;
}

function EstadoConsulta({
  cargando,
  error,
  consultado,
  hayDatos,
  onReintentar
}: EstadoConsultaProps) {
    
  return (
    <>
      {!cargando && !error && !consultado && (
        <p>Presioná consultar para obtener las cotizaciones.</p>
      )}

      {cargando && <p>Consultando cotizaciones...</p>}

      {error && (
        <div>
          <p role="alert">{error}</p>
          <button onClick={onReintentar}>
            Volver a intentar
          </button>
        </div>
      )}

      {consultado && !cargando && !error && hayDatos && (
        <p>Consulta realizada correctamente.</p>
      )}
      {consultado && !cargando && !error && !hayDatos && (
        <p>No hay cotizaciones disponibles.</p>
      )}
    </>
  );
}

export default EstadoConsulta;