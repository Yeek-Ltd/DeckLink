import { Injectable, signal } from '@angular/core';

export interface GitHubReleaseInfo {
  readonly version: string;
  readonly tagName: string;
  readonly releaseUrl: string;
  readonly downloadUrl: string;
  readonly notes: string;
}

const RELEASES_API_URL = 'https://api.github.com/repos/Yeek-Ltd/DeckLink/releases/latest';
const FALLBACK_CURRENT_VERSION = '3.0.0';

function parseSemver(raw: string): [number, number, number] | null {
  const cleaned = raw.trim().replace(/^v/i, '').split('-')[0];
  const parts = cleaned.split('.').map(p => Number.parseInt(p, 10));
  if (parts.length < 2 || parts.some(n => Number.isNaN(n))) {
    return null;
  }
  return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0];
}

function isNewerVersion(latest: string, current: string): boolean {
  const a = parseSemver(latest);
  const b = parseSemver(current);
  if (!a || !b) return false;
  for (let i = 0; i < 3; i++) {
    if (a[i] > b[i]) return true;
    if (a[i] < b[i]) return false;
  }
  return false;
}

@Injectable({ providedIn: 'root' })
export class DeckLinkUpdateService {
  private checked = false;

  readonly availableRelease = signal<GitHubReleaseInfo | null>(null);
  readonly dismissed = signal(false);

  checkOnce(): void {
    if (this.checked) return;
    this.checked = true;
    void this.checkNow();
  }

  dismiss(): void {
    this.dismissed.set(true);
  }

  async checkNow(): Promise<void> {
    try {
      let currentVersion = FALLBACK_CURRENT_VERSION;
      try {
        const verResp = await fetch('/api/system/version');
        if (verResp.ok) {
          const info = (await verResp.json()) as { version?: string };
          if (info?.version) currentVersion = info.version;
        }
      } catch {
        // Fall back to default app version
      }

      const resp = await fetch(RELEASES_API_URL, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!resp.ok) return;

      const data = (await resp.json()) as {
        tag_name?: string;
        html_url?: string;
        body?: string;
        draft?: boolean;
        prerelease?: boolean;
        assets?: Array<{ name?: string; browser_download_url?: string }>;
      };
      if (!data.tag_name || data.draft || data.prerelease) return;

      const latestVersion = data.tag_name.replace(/^v/i, '');
      if (!isNewerVersion(latestVersion, currentVersion)) {
        this.availableRelease.set(null);
        return;
      }

      const setupAsset = data.assets?.find(a =>
        (a.name ?? '').toLowerCase().endsWith('-setup.exe') ||
        (a.name ?? '').toLowerCase().endsWith('.exe'),
      );

      this.availableRelease.set({
        version: latestVersion,
        tagName: data.tag_name,
        releaseUrl: data.html_url ?? 'https://github.com/Yeek-Ltd/DeckLink/releases/latest',
        downloadUrl:
          setupAsset?.browser_download_url ??
          data.html_url ??
          'https://github.com/Yeek-Ltd/DeckLink/releases/latest',
        notes: data.body ?? '',
      });
      this.dismissed.set(false);
    } catch {
      // Offline or GitHub rate-limited — stay silent
    }
  }
}
