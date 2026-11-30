# Portafolio de Victor Curipaco

Portafolio profesional de QA Automation Engineer desarrollado con React, TypeScript, Vite y Material UI.

## Derechos de autor

© 2026 Victor Jean Pierre Curipaco Marquez. Todos los derechos reservados.

El repositorio es público únicamente para exhibición del trabajo realizado. Publicarlo
en GitHub no convierte el código, diseño, textos o recursos originales en software
de uso libre. Consulta el archivo [LICENSE](LICENSE) antes de copiar, modificar,
distribuir o reutilizar el proyecto.

Las bibliotecas, tipografías, iconos e imágenes de terceros conservan las licencias
de sus respectivos titulares.

La navegación principal usa pestañas accesibles de Material UI para mostrar una vista a la vez. En escritorio se puede recorrer con las flechas y activar con Enter o Espacio; en móvil hay un menú de navegación. La ilustración molecular es decorativa y desactiva su movimiento cuando el sistema solicita reducir animaciones.

## Requisitos

- Node.js 20.19+ o 22.12+
- npm

## Inicio local

```bash
npm install
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
npx vercel login
npx vercel link
npm run dev:vercel
```

`npm run dev:vercel` sirve la aplicación junto con las funciones `/api`. `npm run dev` inicia solo Vite y no ejecuta las funciones API.

Los datos públicos de contacto ya tienen valores predeterminados. Puedes sobrescribirlos en `.env.local`:

```env
VITE_CONTACT_EMAIL=correo-profesional
VITE_CONTACT_PHONE=+51XXXXXXXXX
VITE_LINKEDIN_URL=https://www.linkedin.com/in/tu-perfil/
```

## Cómo subir recomendaciones reales

Las recomendaciones visibles actualmente son ejemplos y se pueden identificar por la etiqueta **“Ejemplo ilustrativo”**.

Edita el arreglo `recommendations` en `src/data/portfolio.ts`. Usa el siguiente formato y reemplaza únicamente los ejemplos ficticios:

```ts
{
  name: "Nombre y apellido de la persona",
  role: "Cargo verificado",
  organization: "Empresa u organización",
  relationship: "Ejemplo: jefe directo en NTTDATA",
  quote: "Texto aprobado por la persona que recomienda.",
  imageUrl: "https://ejemplo.com/fotos/persona.jpg",
  linkedInUrl: "https://www.linkedin.com/in/perfil-verificado/",
  isExample: false,
}
```

- Pide permiso antes de publicar el nombre, foto, cargo o recomendación.
- Mantén `isExample: true` mientras no exista una recomendación real verificable.
- Para quitar un ejemplo, elimina su objeto completo del arreglo `recommendations`.
- Para agregar otro perfil, copia otro objeto dentro del arreglo y coloca una coma entre objetos.
- Para mostrar una foto, agrega `imageUrl` con una URL pública aprobada por la persona. LinkedIn no permite extraer automáticamente la foto de un perfil en la mayoría de los casos por privacidad y autenticación; primero carga la foto a un CDN o repositorio público con autorización.
- La fotografía puede guardarse en `public/images/recommendations/` y referirse como `/images/recommendations/nombre.jpg`.
- Si una persona no desea publicar su LinkedIn, elimina la propiedad `linkedInUrl`.
- No publiques una recomendación como real si no existe confirmación directa de quien la escribió.

## CV y documentos de certificación

El apartado **Mi CV** está preparado, pero no presenta enlaces hasta que se agregue el PDF. La opción predeterminada es alojarlo como archivo estático para que no se descargue durante la carga normal de la página:

1. Copia el documento actualizado a `public/cv/CV-Victor-Curipaco.pdf`.
2. En `src/sections/CurriculumSection.tsx`, reemplaza el aviso de archivo pendiente por enlaces al PDF:

   ```tsx
   <Button component="a" href="/cv/CV-Victor-Curipaco.pdf" target="_blank">
     Ver CV
   </Button>
   <Button
     component="a"
     href="/cv/CV-Victor-Curipaco.pdf"
     download="CV-Victor-Curipaco.pdf"
   >
     Descargar CV
   </Button>
   ```

Para compartir documentos de certificaciones, guárdalos en `public/certifications/` con nombres claros y agrega un enlace de visualización/descarga en `src/sections/CertificationsSection.tsx`. También se pueden enlazar documentos en Drive si tienen permiso de acceso público; evita incluir datos personales que no quieras publicar.

## Envío de mensajes y chatbot

El proyecto incluye funciones serverless en `api/` para enviar el formulario mediante Resend y responder preguntas del chatbot. Despliega el proyecto en Vercel y configura estas variables en **Project Settings → Environment Variables**:

La configuración local de Vercel fija el comando de desarrollo a Vite para evitar que un preset Next.js heredado intente ejecutar `next dev`. Vite respeta el puerto asignado por Vercel para que el proxy local pueda alcanzar la aplicación.

`npm run dev:vercel` carga las variables de `.env.local` en el proceso local de Vercel CLI, incluida `OPENROUTER_API_KEY`. Para el sitio publicado, configura la variable en el entorno **Production** de Vercel y vuelve a desplegar.

El modelo gratuito predeterminado es Gemma 4. Las preguntas abiertas se solicitan como texto normal para no depender de que cada modelo respete JSON; si una respuesta trae evidencia estructurada, el endpoint valida sus referencias. Para modelos configurados con `:free`, el enrutamiento usa como máximo tres modelos; los fallbacks no evitan el límite global de solicitudes gratuitas.

### Pruebas del chatbot

Ejecuta `npm run test:e2e` para probar con Playwright los chips predefinidos, el flujo de preguntas abiertas hasta el endpoint y la validación de evidencia. OpenRouter se simula localmente, por lo que estas pruebas no usan la clave ni consumen solicitudes del proveedor. Instala Chromium una vez si Playwright lo solicita:

```bash
npx playwright install chromium
```

Para comprobar opcionalmente una respuesta real del modelo gratuito configurado en `.env.local`, ejecuta `npm run test:e2e:live`. Esta prueba hace una solicitud a OpenRouter y puede consumir el límite gratuito; el comando rechaza modelos que no terminen en `:free`.

```env
CONTACT_TO_EMAIL=jeanpierrecuripaco@gmail.com
CONTACT_FROM_EMAIL=Victor Curipaco <contacto@tu-dominio-verificado>
RESEND_API_KEY=
OPENROUTER_API_KEY=
OPENROUTER_MODEL=google/gemma-4-26b-a4b-it:free
```

Verifica el dominio remitente en Resend antes de configurar `CONTACT_FROM_EMAIL`. `RESEND_API_KEY` y `OPENROUTER_API_KEY` son secretos de servidor: no los guardes en variables `VITE_*`, ni los compartas en el chat o en el repositorio. El formulario confirma el envío solo cuando Resend lo acepta. Los chips sugeridos del chatbot tienen respuestas predefinidas y funcionan sin OpenRouter; las preguntas abiertas requieren `OPENROUTER_API_KEY`. Para estas preguntas, el LLM puede sintetizar una respuesta basada en hechos aprobados por el portafolio; el endpoint valida referencias a esos hechos y usa una respuesta de reserva si no hay evidencia. Esto reduce alucinaciones, aunque ningún LLM puede garantizar riesgo cero.

Si el servicio automático no está configurado o no responde, el formulario abre la aplicación de correo del usuario con el nombre, correo y mensaje prellenados. Esto permite enviar el contacto sin perder los datos mientras se configura Resend.

Para desarrollar con las funciones API localmente, configura el proyecto con Vercel CLI una vez:

```bash
npx vercel login
npx vercel link
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
```

Completa los secretos de `.env.local` para el desarrollo local y no los subas al repositorio. Ejecuta `npm run dev:vercel` para probar las funciones `api/`; `npm run dev` inicia únicamente Vite. En Vercel, el **Development Command** debe ser `npm run dev` o quedar en automático; no lo configures como `vercel dev`. El límite de solicitudes incluido es temporal y por instancia; antes de un lanzamiento con tráfico significativo, configura un servicio de rate limiting compartido en Vercel.

## Compilación

```bash
npm run build
npm run preview
```

## Estructura

```text
src/
├── components/       # Pestañas, gráfico molecular, titular dinámico y componentes compartidos
├── data/             # Contenido tipado del perfil y la trayectoria
├── sections/         # Vistas principales del portafolio
├── theme/            # Tema y tokens de Material UI
├── App.tsx           # Composición del layout
└── main.tsx          # Entrada React y ThemeProvider
```
