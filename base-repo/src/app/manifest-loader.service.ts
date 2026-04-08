import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface RouteEntry {
  js: string;
  css: string;
  element: string;
  label: string;
  icon: string;
}

@Injectable({ providedIn: 'root' })
export class ManifestLoaderService {
  private manifest: Record<string, RouteEntry> | null = null;
  private loaded = new Set<string>();

  constructor(private http: HttpClient) {}

  async getManifest(): Promise<Record<string, RouteEntry>> {
    if (!this.manifest) {
      this.manifest = await firstValueFrom(
        this.http.get<Record<string, RouteEntry>>('/manifest.json')
      );
    }
    return this.manifest!;
  }

  async loadRoute(routeKey: string): Promise<RouteEntry> {
    const manifest = await this.getManifest();
    const entry = manifest[routeKey];
    if (!entry) throw new Error(`No manifest entry for route: ${routeKey}`);

    if (!this.loaded.has(routeKey)) {
      // Inject CSS
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = entry.css;
      document.head.appendChild(link);

      // Inject JS and wait for it to execute
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement('script');
        script.type = 'module';
        script.src = entry.js;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Failed to load script: ${entry.js}`));
        document.head.appendChild(script);
      });

      this.loaded.add(routeKey);
    }

    return entry;
  }
}
