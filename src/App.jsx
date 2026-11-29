// src/App.jsx
import { useCallback } from "react";
import { LenisProvider } from "./context/LenisContext";
import { useScrollLock } from "./hooks/useScrollLock";
import FloatingDecor from "./components/FloatingDecor";
import Surprise from "./components/Surprise";
import FirstMet from "./components/FirstMet";
import Grateful from "./components/Grateful";
import Future from "./components/Future";
import Finale from "./components/Finale";

export default function App() {
  const [locked, setLocked] = useScrollLock(true);
  const unlock = useCallback(() => setLocked(false), [setLocked]);

  return (
    <LenisProvider locked={locked}>
      {/* ── Persistent drifting background ─────────────────── */}
      <FloatingDecor count={20} />

      <main className="relative bg-kuromi-black">
        {/* Gate slide */}
        <Surprise onReady={unlock} nextSectionId="first-met" />

        {/* Chapter I */}
        <FirstMet />

        {/* Chapter II */}
        <Grateful />

        {/* Chapter III */}
        <Future nextSectionId="finale" />

        {/* Final Chapter */}
        <Finale />
      </main>
    </LenisProvider>
  );
}
