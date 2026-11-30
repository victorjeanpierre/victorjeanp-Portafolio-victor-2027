# Hoja de ruta del portafolio

## Estado actual

Completado:
- Portafolio React, TypeScript, Vite y Material UI.
- Navegación por vistas y diseño responsive.
- Perfil, experiencia, especialidades, formación y contacto.
- Sección de recomendaciones con ejemplos claramente marcados.
- Soporte para foto mediante `imageUrl` y fallback con icono.
- Chatbot limitado a hechos del portafolio y pruebas simuladas.
- Formulario con validación, honeypot, límite temporal y respaldo `mailto:`.
- Pruebas Playwright básicas para chatbot y formulario.

Pendiente o parcial:
- Confirmación real de entrega de correo con Resend.
- Recomendaciones reales verificadas.
- Cobertura amplia de happy paths y unhappy paths.
- Pruebas de accesibilidad automatizadas.
- Pruebas de rendimiento y carga.
- Pruebas de seguridad activa.
- Protección compartida contra bots y abuso.
- Validación de headers y secretos del despliegue real.

## Prioridad 1: seguridad y confianza

- Configurar `RESEND_API_KEY`, `CONTACT_TO_EMAIL` y `CONTACT_FROM_EMAIL` en Vercel.
- Verificar el dominio remitente en Resend.
- Sustituir el límite local por una protección compartida distribuida, por ejemplo Vercel WAF/Firewall o un servicio de rate limiting.
- Definir CSP, HSTS, `X-Content-Type-Options`, frame protection y referrer policy.
- Ejecutar gitleaks, npm audit y OWASP ZAP en preview autorizado.
- Mantener todos los secretos fuera de variables `VITE_*`.
- Registrar solo datos mínimos y no guardar mensajes del formulario en navegador o almacenamiento local.

## Prioridad 2: stack QA dentro del repositorio

- Mantener Playwright como suite E2E principal.
- Agregar pruebas de API con `APIRequestContext`.
- Cubrir navegación, campos vacíos, formatos inválidos, límites de longitud, honeypot, método HTTP incorrecto y respuestas del servidor.
- Agregar pruebas de accesibilidad con `@axe-core/playwright`.
- Ejecutar pruebas responsive y teclado.
- Mantener mocks para servicios externos y una suite live opcional separada.
- Crear datos de prueba explícitos y sin datos personales reales.

## Prioridad 3: rendimiento y resiliencia

- Medir `LCP`, `INP`, `CLS` y recursos críticos con Web Vitals.
- Establecer presupuestos de bundle y ejecutar Lighthouse CI.
- Crear una prueba de carga controlada con k6 contra una URL de staging.
- Simular 50, 100 y 500 usuarios solo con autorización y límites definidos.
- Validar que no haya degradación, errores o fugas de memoria antes de aumentar carga.
- Añadir monitoreo de disponibilidad, errores y latencia en producción.

## Prioridad 4: recomendaciones

- Reemplazar nombres y textos ficticios por recomendaciones autorizadas.
- Agregar foto local o URL pública aprobada.
- Mantener `isExample: false` solamente después de verificar el origen.
- No publicar perfiles de LinkedIn falsos ni datos personales sin consentimiento.
- LinkedIn no ofrece extracción fiable de fotos desde su página pública; no se implementará scraping ni autenticación insegura.

## Comando recomendado

```bash
npm run build
npm run test:e2e
npx playwright install chromium
npx tsc -b
```
