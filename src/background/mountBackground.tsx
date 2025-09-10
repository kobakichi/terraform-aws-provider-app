import { createRoot } from 'react-dom/client';
import StarfieldBackground from './StarfieldBackground';

export function mountBackground() {
  const el = document.getElementById('bg-layer');
  if (!el) return;
  // すでにマウント済みならスキップ
  if ((el as any).__mounted) return;
  (el as any).__mounted = true;
  createRoot(el).render(<StarfieldBackground />);
}

