import type { ShowIconName } from "@/types";

interface ShowIconProps {
  name: ShowIconName;
  className?: string;
}

/**
 * Íconos de línea que usan `currentColor`: el color lo define el CSS del
 * contenedor (por eso pueden cambiar con el hover).
 */
export function ShowIcon({ name, className }: ShowIconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {name === "mentalism" && (
        <>
          {/* Ojo: percepción / lectura de la mente */}
          <path d="M3 24s7.5-14 21-14 21 14 21 14-7.5 14-21 14S3 24 3 24z" />
          <circle cx="24" cy="24" r="6.5" />
          <circle cx="24" cy="24" r="1.6" fill="currentColor" />
          <path d="M24 3v3M10 6l2 2.5M38 6l-2 2.5" />
        </>
      )}

      {name === "bar" && (
        <>
          {/* Copa de cóctel */}
          <path d="M8 8h32L24 26z" />
          <path d="M24 26v14M16 40h16" />
          <path d="M13 14h22" />
          <path d="M32 3l-5 10" />
          <circle cx="33" cy="20" r="0.8" fill="currentColor" />
        </>
      )}

      {name === "cards" && (
        <>
          {/* Dos cartas */}
          <rect x="7" y="9" width="21" height="29" rx="3" transform="rotate(-12 17.5 23.5)" />
          <rect x="20" y="9" width="21" height="29" rx="3" transform="rotate(10 30.5 23.5)" />
          <path d="M30.5 19.5l3.2 4.5-3.2 4.5-3.2-4.5z" fill="currentColor" stroke="none" />
        </>
      )}

      {name === "corporate" && (
        <>
          {/* Maletín */}
          <rect x="5" y="14" width="38" height="26" rx="4" />
          <path d="M17 14v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" />
          <path d="M5 26h38" />
          <rect x="21" y="23" width="6" height="7" rx="1.5" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}
