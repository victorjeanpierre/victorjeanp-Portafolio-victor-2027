---
name: portfolio-maintainer
description: Mantiene y mejora el portafolio profesional de Victor Curipaco. Úsala al modificar contenido, recomendaciones, pruebas, seguridad, correo, chatbot o documentación del proyecto.
---

# Portfolio Maintainer

## Instrucciones

1. Leer `ROADMAP.md`, `README.md` y el estado de git antes de modificar.
2. Mantener React, TypeScript, Vite y Material UI como stack principal.
3. No inventar datos personales, cargos, empresas, certificados, recomendaciones ni evidencia profesional.
4. Las recomendaciones ficticias deben conservar `isExample: true` y una advertencia visible.
5. Solo publicar una recomendación real después de obtener autorización y verificar su origen.
6. No guardar secretos ni valores sensibles en código, variables `VITE_*`, capturas o commits.
7. Mantener el contacto mediante `/api/contact` y el respaldo `mailto:` sin almacenar mensajes en el navegador.
8. Mantener el chatbot limitado a hechos verificables en `server/chatKnowledge.ts`.
9. Agregar o actualizar pruebas Playwright para cualquier comportamiento nuevo.
10. Ejecutar primero la prueba más pequeña y luego `npm run build` cuando haya cambios de UI o TypeScript.

## Estructura relevante

- Contenido público: `src/data/portfolio.ts`
- Secciones: `src/sections/`
- APIs: `api/`
- Reglas y límites del servidor: `server/`
- Pruebas: `tests/e2e/`
- Servidor mock de Playwright: `scripts/playwright-test-server.mjs`
- Hoja de ruta: `ROADMAP.md`
- Configuración pública local: `.env.example`

## Recomendaciones

Usar la interfaz `Recommendation`:

```ts
{
  name: "Nombre verificado",
  role: "Cargo verificado",
  organization: "Organización",
  relationship: "Relación profesional",
  quote: "Texto autorizado",
  imageUrl: "/images/recommendations/nombre.jpg",
  linkedInUrl: "https://www.linkedin.com/in/perfil/",
  isExample: false,
}
```

Si no existe foto verificada, omitir `imageUrl` y usar el fallback visual.

## Seguridad

Para cambios de API o autenticación:
- Validar método, origen, tipo y longitud.
- Mantener límites de solicitudes y mensajes útiles sin revelar configuración.
- Registrar errores sin incluir API keys, cuerpos completos ni datos personales.
- Probar con mocks antes de usar proveedores reales.
- No afirmar que el correo fue enviado hasta que el proveedor confirme la aceptación.

## Calidad

Mantener pruebas para happy path, datos inválidos, campos vacíos, límites, servicios caídos, bots simulados y navegación por teclado. Las pruebas de carga deben ejecutarse únicamente contra entornos de staging autorizados.
