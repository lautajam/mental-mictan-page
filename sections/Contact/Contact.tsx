"use client";

import { FormEvent, useState } from "react";
import { fillMessage, openWhatsApp } from "@/lib/whatsapp";
import { siteConfig } from "@/data/config";
import { Button } from "@/components/ui/Button/Button";
import { RevealWrapper } from "@/components/ui/RevealWrapper/RevealWrapper";
import styles from "./Contact.module.css";

const eventTypes = [
  "Cumpleaños",
  "Recepción / Bar",
  "Evento empresarial",
  "Evento privado",
  "Teatro / Espacio cultural",
  "Otro",
];

export function Contact() {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [evento, setEvento] = useState("");
  const [fecha, setFecha] = useState("");
  const [mensaje, setMensaje] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const fechaFormateada = fecha.split("-").reverse().join("/");

    const texto = fillMessage(siteConfig.contactFormWhatsAppMessage, {
      nombre,
      telefono,
      evento,
      fecha: fechaFormateada,
      mensaje,
    });

    openWhatsApp(texto);
  }

  return (
    <section className={styles.section} id="contacto">
      <div className="container">
        <RevealWrapper>
          <div style={{ textAlign: "center" }}>
            <span className="eyebrow">Hablemos</span>
            <h2 className={styles.heading}>¿Tenés un evento?</h2>
            <p className={styles.description}>
              Contame un poco sobre tu propuesta y me pondré en contacto con vos
              para conversar sobre los detalles.
            </p>
          </div>
        </RevealWrapper>

        <RevealWrapper delay={150}>
        <div className={styles.card}>
          <form onSubmit={handleSubmit}>
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="nombre" className={styles.label}>
                  Nombre y apellido *
                </label>
                <input
                  type="text"
                  id="nombre"
                  className={styles.input}
                  placeholder="Tu nombre"
                  required
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="telefono" className={styles.label}>
                  Teléfono *
                </label>
                <input
                  type="tel"
                  id="telefono"
                  className={styles.input}
                  placeholder="Tu número de contacto"
                  required
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="evento" className={styles.label}>
                  Tipo de evento *
                </label>
                <select
                  id="evento"
                  className={styles.select}
                  required
                  value={evento}
                  onChange={(e) => setEvento(e.target.value)}
                >
                  <option value="" disabled>
                    Seleccioná una opción
                  </option>
                  {eventTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="fecha" className={styles.label}>
                  Fecha del evento *
                </label>
                <input
                  type="date"
                  id="fecha"
                  className={styles.input}
                  required
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.fieldFull}>
              <label htmlFor="mensaje" className={styles.label}>
                Contame sobre tu propuesta *
              </label>
              <textarea
                id="mensaje"
                className={styles.textarea}
                rows={4}
                placeholder="Lugar, cantidad de invitados, horario y cualquier otro detalle..."
                required
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
              />
            </div>

            <div className={styles.submit}>
              <Button variant="primary" size="lg" type="submit" full>
                Enviar consulta por WhatsApp
              </Button>
            </div>

            <p className={styles.note}>
              Al continuar, se abrirá WhatsApp con tu consulta preparada para
              enviar.
            </p>
          </form>
        </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
