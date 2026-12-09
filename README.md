Pulso Abierto

Pulso Abierto es una aplicación web desarrollada con React y TypeScript que permite consultar cotizaciones de criptomonedas en dólares estadounidenses. Incluye navegación entre una lista y páginas de detalle, validación de formularios y un sistema de favoritos que conserva las selecciones después de recargar la aplicación.

Tecnologías principales

- React: construcción de la interfaz.
- TypeScript: tipado estático.
- Vite: entorno de desarrollo y generación del build.
- React Router: navegación entre páginas.
- Zustand: gestión del estado global de favoritos y persistencia.
- Zod: validación de formularios.
- Vitest: ejecución de pruebas automatizadas.
- Testing Library: pruebas de componentes e interacciones.
- CoinGecko API: obtención de cotizaciones de criptomonedas.
- Oxlint: revisión estática del código.

Requisitos previos

- Node.js y npm instalados.
- Una clave de acceso de demostración de CoinGecko API.

Instalación

1. Clonar el repositorio:
   
   git clone https://github.com/martinianolorax9/pulso-abierto.git

2. Ingresar a la carpeta del proyecto:
   
   cd pulso-abierto

3. Instalar las dependencias:
   
   npm install

4. Crear un archivo ".env.local" en la raíz del proyecto y configurar la variable de entorno:
   
   VITE_COINGECKO_API_KEY=tu_clave_de_coingecko
   
   Esta variable contiene la clave de acceso utilizada para realizar solicitudes a CoinGecko API. No se debe publicar ni compartir la clave personal.

Ejecución en desarrollo

Para iniciar la aplicación en el entorno de desarrollo:

npm run dev

Vite mostrará en la terminal la dirección local para abrir la aplicación en el navegador.

Pruebas automatizadas

Para ejecutar las pruebas:

npm run test

Generación del build

Para comprobar los tipos de TypeScript y generar la versión de producción:

npm run build

Los archivos generados se guardan en la carpeta "dist".

Vista previa del build

Para comprobar localmente la versión de producción:

npm run preview

Vite mostrará en la terminal la dirección local para visualizar el resultado.

Revisión de código

Para ejecutar el análisis estático con Oxlint:

npm run lint

Aplicación publicada

La aplicación se encuentra desplegada en Vercel:

https://pulso-abierto-self.vercel.app/

Documentación y configuración

Esta documentación refleja los comandos definidos en "package.json", las tecnologías y herramientas utilizadas y la configuración real del proyecto.

Las variables de entorno se documentan únicamente por su nombre y finalidad. Las claves privadas no deben incluirse en el repositorio ni en este archivo.

Verificación final:

Pruebas ejecutadas: npm run test - resultado satisfactorio.
Build: generado correctamente mediante npm run build.
Preview: comprobado localmente mediante npm run preview.
Despliegue: realizado correctamente en Vercel. Aplicación pública disponible.
Fecha de verificación 9/12/2026