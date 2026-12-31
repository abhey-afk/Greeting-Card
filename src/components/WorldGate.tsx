import { Component, lazy, Suspense, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

const World = lazy(() => import('../three/World'));

class WorldBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}
export function WorldFallback({ chapter, loading = false }: { chapter: number; loading?: boolean }) {
  return <div className={'world-fallback fallback-' + chapter} data-renderer="fallback" aria-hidden="true">
    <div className="fallback-portal" /><div className="fallback-portal portal-echo" /><div className="fallback-stars" />
    {loading && <span className="world-loading">Gathering a little stardust…</span>}
  </div>;
}

export default function WorldGate({ chapter, quiet, mode = 'world' }: { chapter: number; quiet: boolean; mode?: 'world' | 'year' }) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [lost, setLost] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(location.search).get('quality') === 'lite') { setSupported(false); return; }
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    setSupported(Boolean(gl));
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }, []);
  const fallback = mode === 'year' ? null : <WorldFallback chapter={chapter} />;
  if (!supported || lost || quiet || (mode === 'world' && (chapter === 3 || chapter === 4 || chapter === 5 || chapter === 6))) return fallback;
  return <WorldBoundary fallback={fallback}><Suspense fallback={mode === 'year' ? null : <WorldFallback chapter={chapter} loading />}>
    <World chapter={chapter} mode={mode} onContextLost={() => setLost(true)} />
  </Suspense></WorldBoundary>;
}
