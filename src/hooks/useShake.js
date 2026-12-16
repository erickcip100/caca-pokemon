import { useEffect, useRef } from 'react';
import { Accelerometer } from 'expo-sensors';

// Força em "g". Parado, o aparelho marca cerca de 1.
export const SHAKE_THRESHOLD = 1.8;

export default function useShake(active, onShake, onUnavailable) {
  // Refs guardam as funções mais recentes sem recriar a assinatura
  const shakeRef = useRef(onShake);
  const unavailableRef = useRef(onUnavailable);
  shakeRef.current = onShake;
  unavailableRef.current = onUnavailable;

  useEffect(() => {
    if (!active) return;
    let subscription;
    let cancelled = false;
    let done = false;

    async function start() {
      const available = await Accelerometer.isAvailableAsync();
      if (cancelled) return;
      if (!available) return unavailableRef.current();
      Accelerometer.setUpdateInterval(100);
      subscription = Accelerometer.addListener(({ x, y, z }) => {
        const force = Math.sqrt(x * x + y * y + z * z);
        if (!done && force > SHAKE_THRESHOLD) {
          done = true; // um arremesso por tentativa
          shakeRef.current();
        }
      });
    }
    start().catch(() => unavailableRef.current());

    // Limpeza: cancelar, capturar ou sair da tela
    return () => {
      cancelled = true;
      subscription?.remove();
    };
  }, [active]);
}
