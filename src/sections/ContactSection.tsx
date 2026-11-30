import { useState, type FormEvent, type ReactNode } from "react";
import {
  AlternateEmailRounded,
  LocalPhoneOutlined,
  OpenInNewRounded,
  SendRounded,
} from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { contact, profile } from "../data/portfolio";
import { PageIllustration } from "../components/PageIllustration";
import { SectionHeading } from "../components/SectionHeading";

interface ContactChannel {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
}

export function ContactSection() {
  const hasEmail = contact.email.length > 0;
  const phoneHref = contact.phone.replace(/[^\d+]/g, "");
  const hasPhone = /^\+?\d{7,15}$/.test(phoneHref);
  const whatsappNumber = phoneHref.replace(/\D/g, "");
  const hasLinkedIn =
    contact.linkedInUrl.length > 0 &&
    /^https:\/\/([a-z]+\.)?linkedin\.com\//i.test(contact.linkedInUrl);
  const channels: ContactChannel[] = [];
  const [isSending, setIsSending] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<{
    severity: "success" | "error";
    message: string;
  } | null>(null);

  if (hasPhone) {
    channels.push({
      label: "Teléfono",
      value: contact.phone,
      href: `tel:${phoneHref}`,
      icon: <LocalPhoneOutlined aria-hidden="true" />,
    });
  }
  if (hasPhone && whatsappNumber.length >= 7) {
    channels.push({
      label: "WhatsApp",
      value: contact.phone,
      href: `https://wa.me/${whatsappNumber}`,
      icon: <FaWhatsapp aria-hidden="true" />,
      external: true,
    });
  }
  if (hasEmail) {
    channels.push({
      label: "Correo electrónico",
      value: contact.email,
      href: `mailto:${contact.email}`,
      icon: <AlternateEmailRounded aria-hidden="true" />,
    });
  }
  if (hasLinkedIn) {
    channels.push({
      label: "LinkedIn",
      value: "Ver perfil profesional",
      href: contact.linkedInUrl,
      icon: <FaLinkedin aria-hidden="true" color="#0A66C2" />,
      external: true,
    });
  }

  const handleMessageSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!hasEmail || isSending) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const senderEmail = String(formData.get("senderEmail") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const website = String(formData.get("website") ?? "").trim();

    setIsSending(true);
    setSubmissionStatus(null);

    const openEmailClient = () => {
      const subject = encodeURIComponent(`Contacto desde el portafolio - ${name}`);
      const body = encodeURIComponent(
        `Nombre: ${name}\nCorreo: ${senderEmail}\n\n${message}`,
      );
      window.location.assign(
        `mailto:${contact.email}?subject=${subject}&body=${body}`,
      );
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: senderEmail, message, website }),
      });
      const responseText = await response.text();
      let result: unknown = null;
      if (responseText) {
        try {
          result = JSON.parse(responseText) as unknown;
        } catch {
          result = null;
        }
      }

      if (!response.ok) {
        const errorMessage =
          result !== null &&
          typeof result === "object" &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "No se pudo enviar el mensaje. Inténtalo más tarde.";
        if (response.status === 404 || response.status === 502 || response.status === 503) {
          openEmailClient();
          setSubmissionStatus({
            severity: "success",
            message: "Se abrió tu aplicación de correo con el mensaje preparado.",
          });
          return;
        }
        setSubmissionStatus({ severity: "error", message: errorMessage });
        return;
      }

      if (
        result === null ||
        typeof result !== "object" ||
        !("ok" in result) ||
        result.ok !== true
      ) {
        throw new Error("El servicio no confirmó el envío. Inténtalo nuevamente.");
      }

      form.reset();
      setSubmissionStatus({
        severity: "success",
        message: "Mensaje aceptado para envío. Gracias por escribirme.",
      });
    } catch {
      openEmailClient();
      setSubmissionStatus({
        severity: "success",
        message: "Se abrió tu aplicación de correo con el mensaje preparado.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Box
      component="section"
      id="contacto"
      aria-labelledby="contact-title"
      sx={{ bgcolor: "#eaf0ed", py: { xs: 8, md: 11 } }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          id="contact-title"
          headingComponent="h1"
          eyebrow="Contacto"
          title="Conversemos sobre calidad"
          description={`Para oportunidades profesionales, colaboración en QA o automatización, puedes contactar a ${profile.shortName} por estos canales.`}
          visual={<PageIllustration kind="contact" />}
        />
        <Grid container spacing={2.5} alignItems="stretch">
          <Grid item xs={12} sm={6}>
            <Card
              component="section"
              aria-labelledby="contact-channels-title"
              sx={{ height: "100%", borderRadius: 2 }}
            >
              <CardContent sx={{ p: { xs: 2.5, md: 3.5 }, "&:last-child": { pb: { xs: 2.5, md: 3.5 } } }}>
                <Typography id="contact-channels-title" component="h2" variant="h3" sx={{ fontSize: 21 }}>
                  Datos de contacto
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>
                  Selecciona el canal que te resulte más cómodo.
                </Typography>
                <Stack
                  component="ul"
                  spacing={1.25}
                  sx={{ listStyle: "none", m: 0, p: 0, mt: 2.5 }}
                >
                  {channels.map((channel) => (
                    <Box component="li" key={channel.label}>
                      <Box
                        component="a"
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={channel.external ? "noopener noreferrer" : undefined}
                        aria-label={`${channel.label}: ${channel.value}`}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.5,
                          p: 1.5,
                          color: "text.primary",
                          textDecoration: "none",
                          border: "1px solid",
                          borderColor: "divider",
                          borderRadius: 1.5,
                          transition: "border-color 160ms ease, background-color 160ms ease",
                          "&:hover": {
                            borderColor: "secondary.main",
                            bgcolor: "action.hover",
                          },
                          "&:focus-visible": {
                            outline: "3px solid",
                            outlineColor: "secondary.main",
                            outlineOffset: 2,
                          },
                          "@media (prefers-reduced-motion: reduce)": { transition: "none" },
                        }}
                      >
                        <Box
                          aria-hidden="true"
                          sx={{
                            display: "grid",
                            placeItems: "center",
                            width: 40,
                            height: 40,
                            flexShrink: 0,
                            borderRadius: 1.25,
                            bgcolor: "#e8efeb",
                            color: "secondary.dark",
                            "& svg": { fontSize: 21 },
                          }}
                        >
                          {channel.icon}
                        </Box>
                        <Box sx={{ minWidth: 0, flex: 1 }}>
                          <Typography component="span" variant="caption" color="text.secondary">
                            {channel.label}
                          </Typography>
                          <Typography
                            component="span"
                            variant="body2"
                            sx={{ display: "block", fontWeight: 700, overflowWrap: "anywhere" }}
                          >
                            {channel.value}
                          </Typography>
                        </Box>
                        {channel.external && (
                          <OpenInNewRounded
                            aria-hidden="true"
                            sx={{ flexShrink: 0, fontSize: 18, color: "text.secondary" }}
                          />
                        )}
                      </Box>
                    </Box>
                  ))}
                </Stack>
                {(!hasEmail || !hasPhone || !hasLinkedIn) && (
                  <Typography
                    role="note"
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 2.5, pt: 2, borderTop: "1px solid", borderColor: "divider" }}
                  >
                    Algunos canales no están disponibles. Puedes configurarlos con{" "}
                    <code>VITE_CONTACT_PHONE</code>, <code>VITE_CONTACT_EMAIL</code> y{" "}
                    <code>VITE_LINKEDIN_URL</code> en <code>.env.local</code>.
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Card
              component="section"
              aria-labelledby="contact-message-title"
              sx={{ height: "100%", borderRadius: 2 }}
            >
              <CardContent sx={{ p: { xs: 2.5, md: 3.5 }, "&:last-child": { pb: { xs: 2.5, md: 3.5 } } }}>
                <Typography id="contact-message-title" component="h2" variant="h3" sx={{ fontSize: 21 }}>
                  Déjame un mensaje
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>
                  Completa los campos para enviarle un mensaje a Victor.
                </Typography>
                {hasEmail ? (
                  <Stack
                    component="form"
                    spacing={2}
                    onSubmit={handleMessageSubmit}
                    sx={{ mt: 2.5 }}
                  >
                    <Box
                      component="label"
                      aria-hidden="true"
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "1px",
                        height: "1px",
                        p: 0,
                        m: "-1px",
                        overflow: "hidden",
                        clip: "rect(0, 0, 0, 0)",
                        whiteSpace: "nowrap",
                        border: 0,
                      }}
                    >
                      Dejar este campo vacío
                      <input name="website" tabIndex={-1} autoComplete="off" />
                    </Box>
                    <TextField
                      name="name"
                      label="Nombre"
                      autoComplete="name"
                      required
                      fullWidth
                    />
                    <TextField
                      name="senderEmail"
                      label="Correo electrónico"
                      type="email"
                      autoComplete="email"
                      required
                      fullWidth
                    />
                    <TextField
                      name="message"
                      label="Mensaje"
                      multiline
                      minRows={4}
                      required
                      fullWidth
                    />
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={isSending}
                      startIcon={
                        isSending ? (
                          <CircularProgress size={18} color="inherit" aria-label="Enviando" />
                        ) : (
                          <SendRounded aria-hidden="true" />
                        )
                      }
                    >
                      {isSending ? "Enviando…" : "Enviar mensaje"}
                    </Button>
                    <Typography variant="caption" color="text.secondary">
                      Tu nombre, correo y mensaje se enviarán a Victor por correo mediante Resend.
                    </Typography>
                    {submissionStatus && (
                      <Alert
                        severity={submissionStatus.severity}
                        role={submissionStatus.severity === "error" ? "alert" : "status"}
                      >
                        {submissionStatus.message}
                      </Alert>
                    )}
                  </Stack>
                ) : (
                  <Typography role="note" color="text.secondary" sx={{ mt: 2.5 }}>
                    El formulario estará disponible cuando se configure el correo de contacto.
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
