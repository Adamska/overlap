import { SceneCanvas } from '@/components/shell/SceneCanvas';

export default function AtlasPage() {
  return (
    <>
      <SceneCanvas />
      <main className="relative z-10 flex min-h-screen items-center justify-center">
        <h1 className="font-display text-7xl tracking-tight">Overlap</h1>
      </main>
    </>
  );
}
