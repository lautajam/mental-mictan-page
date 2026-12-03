"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import styles from "./MindTrick.module.css";

/*
 * Truco clásico de mentalismo: la persona piensa una de 5 cartas y "desaparece".
 * Secreto: en la segunda tanda NINGUNA de las cartas se repite, así que la
 * elegida (sea cual sea) ya no está. No agregar acá cartas de la primera tanda.
 */
const FIRST = ["K♠", "Q♥", "J♣", "K♦", "Q♣"];
const SECOND = ["J♦", "Q♠", "K♣", "J♥"];

// How long the "reading your mind" pause lasts (ms)
const THINKING_MS = 1600;

type Step = "pick" | "thinking" | "reveal";

export function MindTrick() {
  const [step, setStep] = useState<Step>("pick");

  useEffect(() => {
    if (step !== "thinking") return;
    const timer = setTimeout(() => setStep("reveal"), THINKING_MS);
    return () => clearTimeout(timer);
  }, [step]);

  const cards = step === "reveal" ? SECOND : FIRST;

  return (
    <div className={styles.trick}>
      <div
        className={`${styles.cards} ${step === "thinking" ? styles.thinking : ""}`}
      >
        {cards.map((card) => (
          <span
            key={card}
            className={`${styles.card} ${/[♥♦]/.test(card) ? styles.red : ""}`}
          >
            {/* During the pause the cards are face down */}
            {step === "thinking" ? "" : card}
          </span>
        ))}
      </div>

      <p className={styles.message} aria-live="polite">
        {step === "pick" && "Pensá en una de estas cartas."}
        {step === "thinking" && "Leyendo tu mente…"}
        {step === "reveal" && "Tu carta desapareció."}
      </p>

      <Button
        size="sm"
        className={styles.button}
        disabled={step === "thinking"}
        onClick={() => setStep(step === "pick" ? "thinking" : "pick")}
      >
        {step === "reveal" ? "PROBAR OTRA VEZ" : "YA LA PENSÉ"}
      </Button>
    </div>
  );
}
