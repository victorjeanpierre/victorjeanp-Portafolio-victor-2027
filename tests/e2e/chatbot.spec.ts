import { expect, test } from "@playwright/test";

const liveLlm = process.env.PLAYWRIGHT_LIVE_LLM === "1";
const generatedAnswer =
  "Victor aporta más de cuatro años de experiencia en QA y trabaja con aplicaciones del sector financiero. Su enfoque combina automatización de pruebas, análisis de riesgo y accesibilidad.";
const fallbackAnswer =
  "No encuentro esa información verificada en el portafolio. Puedo responder sobre su perfil, experiencia, herramientas, formación y contacto.";
const hiringAnswer =
  "Victor puede aportar más de cuatro años de experiencia en QA, automatización para API, web y móvil, y experiencia actual en el sector financiero. Su enfoque prioriza el riesgo del negocio, pruebas mantenibles, accesibilidad y colaboración con desarrollo y producto.";

test.beforeEach(async ({ page }) => {
  await page.request.post("/__test/reset");
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir asistente de Victor" }).click();
});

test("responde un chip con la respuesta predefinida sin llamar al LLM", async ({
  page,
}) => {
  const question = "¿Cómo automatiza pruebas de API, web y móvil?";
  const conversation = page.getByRole("log", {
    name: "Conversación con el asistente",
  });

  await page.getByRole("button", { name: question, exact: true }).click();

  await expect(
    conversation.getByText(
      "Para API utiliza Karate DSL y Postman; para web, Playwright, Selenium, Cucumber y Page Object Model; y para móvil, Appium y XCUITest con dispositivos físicos y device farms.",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(conversation.getByText("Respuesta predefinida")).toBeVisible();

  const status = await page.request.get("/__test/status").then((response) =>
    response.json(),
  );
  expect(status.calls).toBe(0);
});

test("responde una solicitud de contratación con hechos del portafolio", async ({
  page,
}) => {
  const conversation = page.getByRole("log", {
    name: "Conversación con el asistente",
  });

  await page
    .getByRole("textbox", { name: "Escribe una pregunta" })
    .fill("convénceme de contratar a Victor");
  await page.getByRole("button", { name: "Enviar pregunta" }).click();

  await expect(conversation.getByText(hiringAnswer, { exact: true })).toBeVisible();
  await expect(conversation.getByText("Respuesta predefinida")).toBeVisible();

  const status = await page.request.get("/__test/status").then((response) =>
    response.json(),
  );
  expect(status.calls).toBe(0);
});

test("envía una pregunta abierta al LLM y muestra su respuesta", async ({
  page,
}) => {
  const question = "Que puede aportar Victor a un equipo QA financiero?";
  const conversation = page.getByRole("log", {
    name: "Conversación con el asistente",
  });

  await page.getByRole("textbox", { name: "Escribe una pregunta" }).fill(question);
  await page.getByRole("button", { name: "Enviar pregunta" }).click();

  if (liveLlm) {
    const outcome = await Promise.race([
      conversation
        .getByText("LLM · hechos verificados", { exact: true })
        .waitFor({ state: "visible", timeout: 30_000 })
        .then(() => "respuesta LLM fundamentada"),
      conversation
        .getByText("Respuesta del LLM", { exact: true })
        .waitFor({ state: "visible", timeout: 30_000 })
        .then(() => "respuesta LLM generada"),
      conversation
        .getByText("Respuesta de reserva", { exact: true })
        .waitFor({ state: "visible", timeout: 30_000 })
        .then(async () => `fallback: ${await conversation.innerText()}`),
      page
        .getByRole("alert")
        .waitFor({ state: "visible", timeout: 30_000 })
        .then(async () => `error del endpoint: ${await page.getByRole("alert").innerText()}`),
    ]);
    expect(outcome, `Resultado de la prueba real: ${outcome}`).toMatch(
      /^respuesta LLM (fundamentada|generada)$/,
    );
    await expect(conversation.getByText(fallbackAnswer, { exact: true })).toHaveCount(0);
  } else {
    await expect(conversation.getByText("Respuesta del LLM", { exact: true })).toBeVisible();
    await expect(conversation.getByText(generatedAnswer, { exact: true })).toBeVisible();
  }

  const status = await page.request.get("/__test/status").then((response) =>
    response.json(),
  );
  expect(status.calls).toBe(1);
  expect(status.lastRequest.question).toBe(question);
  expect(status.requests[0].models.length).toBeLessThanOrEqual(3);
});

test("acepta JSON en bloque y referencias de evidencia numéricas como texto", async ({
  page,
}) => {
  test.skip(liveLlm, "Este caso requiere el formato alternativo simulado.");

  const conversation = page.getByRole("log", {
    name: "Conversación con el asistente",
  });

  await page
    .getByRole("textbox", { name: "Escribe una pregunta" })
    .fill("prueba formato alternativo");
  await page.getByRole("button", { name: "Enviar pregunta" }).click();

  await expect(conversation.getByText(generatedAnswer, { exact: true })).toBeVisible();
  await expect(
    conversation.getByText("LLM · hechos verificados", { exact: true }),
  ).toBeVisible();
});

test("extrae la respuesta de contenido de texto envuelto en un objeto", async ({
  page,
}) => {
  test.skip(liveLlm, "Este caso requiere la respuesta de contenido simulada.");

  const conversation = page.getByRole("log", {
    name: "Conversación con el asistente",
  });
  const question = "prueba contenido como objeto";

  await page.getByRole("textbox", { name: "Escribe una pregunta" }).fill(question);
  await page.getByRole("button", { name: "Enviar pregunta" }).click();

  await expect(conversation.getByText(generatedAnswer, { exact: true })).toBeVisible();
  await expect(
    conversation.getByText("LLM · hechos verificados", { exact: true }),
  ).toBeVisible();

  const status = await page.request.get("/__test/status").then((response) =>
    response.json(),
  );
  expect(status.calls).toBe(1);
});

test("descarta respuestas del modelo sin referencias verificables", async ({
  page,
}) => {
  test.skip(liveLlm, "Este caso requiere la respuesta inválida simulada.");

  const conversation = page.getByRole("log", {
    name: "Conversación con el asistente",
  });

  await page
    .getByRole("textbox", { name: "Escribe una pregunta" })
    .fill("prueba sin evidencia");
  await page.getByRole("button", { name: "Enviar pregunta" }).click();

  await expect(conversation.getByText(fallbackAnswer, { exact: true })).toBeVisible();
  await expect(
    conversation.getByText("Respuesta de reserva", { exact: true }),
  ).toBeVisible();
  await expect(
    conversation.getByText("Afirmación inventada sin respaldo.", { exact: true }),
  ).toHaveCount(0);
});

test("envía el formulario de contacto a la API", async ({ page }) => {
  await page.getByRole("button", { name: "Cerrar chat", exact: true }).click();
  await page.getByRole("tab", { name: "Contacto", exact: true }).click();

  await page.getByRole("textbox", { name: "Nombre", exact: true }).fill("Ana Ruiz");
  await page
    .getByRole("textbox", { name: "Correo electrónico", exact: true })
    .fill("ana@example.com");
  await page
    .getByRole("textbox", { name: "Mensaje", exact: true })
    .fill("Me interesa conversar sobre una vacante QA.");
  await page.getByRole("button", { name: "Enviar mensaje", exact: true }).click();

  await expect(
    page.getByRole("status").getByText(
      "Mensaje aceptado para envío. Gracias por escribirme.",
      { exact: true },
    ),
  ).toBeVisible();
});

test("muestra las recomendaciones como ejemplos ilustrativos", async ({ page }) => {
  await page.getByRole("button", { name: "Cerrar chat", exact: true }).click();
  await page
    .getByRole("tab", { name: "Recomendaciones", exact: true })
    .click();

  await expect(
    page.getByText(
      "Los perfiles y recomendaciones visibles actualmente son ejemplos ilustrativos y no representan opiniones reales.",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(page.getByText("Ejemplo ilustrativo", { exact: true })).toHaveCount(2);
});

test("muestra la cinta de tecnologías en la página principal", async ({ page }) => {
  await page.getByRole("button", { name: "Cerrar chat", exact: true }).click();

  const technologyStrip = page.getByRole("region", {
    name: "Tecnologías utilizadas",
    exact: true,
  });
  await expect(technologyStrip).toBeVisible();
  await expect(page.getByText("TypeScript", { exact: true }).first()).toBeVisible();

  const bounds = await technologyStrip.boundingBox();
  const viewport = page.viewportSize();
  expect(bounds?.width).toBeGreaterThan((viewport?.width ?? 0) * 0.75);
});

test("mantiene el titular sin subtítulo ni control de pausa", async ({ page }) => {
  await expect(
    page.getByText(
      "En QA, cada idea se convierte en calidad verificable para APIs, web, aplicaciones móviles, accesibilidad, rendimiento y seguridad.",
      { exact: true },
    ),
  ).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Pausar cambio" })).toHaveCount(0);
});

test("muestra los apartados de CV y certificaciones sin enlaces pendientes", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Cerrar chat", exact: true }).click();
  await page.getByRole("button", { name: "Más", exact: true }).click();
  await page.getByRole("menuitem", { name: "Mi CV", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Mi CV", exact: true })).toBeVisible();
  await expect(page.getByText(/El archivo del CV todavía no se ha agregado/)).toBeVisible();
  await expect(page.getByRole("link", { name: /CV/i })).toHaveCount(0);

  await page.getByRole("button", { name: "Más", exact: true }).click();
  await page.getByRole("menuitem", { name: "Certificaciones", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Certificaciones y cursos", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(/Los documentos verificables se agregarán cuando estén disponibles/),
  ).toBeVisible();
});

test("mantiene la página sin desbordamiento horizontal en distintos anchos", async ({
  page,
}) => {
  test.setTimeout(90_000);
  const views = [
    "Experiencia",
    "Especialidades",
    "Formación",
    "Certificaciones",
    "Mi CV",
    "Recomendaciones",
    "Contacto",
  ];
  const viewIds: Record<string, string> = {
    Experiencia: "experiencia",
    Especialidades: "especialidades",
    Formación: "formacion",
    Certificaciones: "certificaciones",
    "Mi CV": "cv",
    Recomendaciones: "recomendaciones",
    Contacto: "contacto",
  };

  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(
      dimensions.content,
      `Desbordamiento horizontal con viewport de ${width}px`,
    ).toBeLessThanOrEqual(dimensions.viewport);

    if (width < 900) {
      await expect(
        page.getByRole("button", { name: "Abrir navegación" }),
      ).toBeVisible();
    } else {
      await expect(
        page.getByRole("navigation", { name: "Navegación por vistas" }),
      ).toBeVisible();
      await expect(page.getByRole("button", { name: "Más" })).toBeVisible();
    }

    for (const view of views) {
      if (width < 900) {
        await page.getByRole("button", { name: "Abrir navegación" }).click();
        await page
          .getByRole("navigation", { name: "Navegación móvil" })
          .getByRole("button", { name: view, exact: true })
          .click();
      } else if (["Formación", "Certificaciones", "Mi CV"].includes(view)) {
        await page.getByRole("button", { name: "Más" }).click();
        await page.getByRole("menuitem", { name: view, exact: true }).click();
      } else {
        await page.getByRole("tab", { name: view, exact: true }).click();
      }

      await expect(page.locator(`#panel-${viewIds[view]}`)).toBeVisible();
      const activeDimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
        overflowingElements: Array.from(document.querySelectorAll("body *"))
          .map((element) => {
            const rect = element.getBoundingClientRect();
            return {
              tag: element.tagName,
              id: element.id,
              className:
                typeof element.className === "string" ? element.className : "",
              right: Math.round(rect.right),
              width: Math.round(rect.width),
            };
          })
          .filter((element) => element.right > document.documentElement.clientWidth)
          .slice(0, 5),
      }));
      expect(
        activeDimensions.content,
        `Desbordamiento en "${view}" con viewport de ${width}px: ${JSON.stringify(
          activeDimensions.overflowingElements,
        )}`,
      ).toBeLessThanOrEqual(activeDimensions.viewport);
    }
  }
});
