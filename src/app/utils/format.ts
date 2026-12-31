import {ResultSnapshot} from '../data/models';
import {buildShareUrl} from '../services/share-codec';

export function formatEditionLabel(mode: number): string {
  if (mode === 30) return 'Quick · 30 Q';
  if (mode === 60) return 'Standard · 60 Q';
  if (mode === 120) return 'Deep · 120 Q';
  return `Custom · ${mode} Q`;
}

export function formatDateShort(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateLong(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export async function copySnapshotShareLink(snapshot: ResultSnapshot): Promise<boolean> {
  if (typeof window === 'undefined' || !window.navigator?.clipboard) {
    return false;
  }
  const url = buildShareUrl(snapshot, window.document.baseURI || window.location.origin);
  await window.navigator.clipboard.writeText(url);
  return true;
}
