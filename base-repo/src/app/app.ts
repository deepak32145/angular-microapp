import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ManifestLoaderService, RouteEntry } from './manifest-loader.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  navItems = signal<Array<{ path: string; label: string; icon: string }>>([]);

  constructor(private loader: ManifestLoaderService) {}

  async ngOnInit() {
    const manifest = await this.loader.getManifest();
    this.navItems.set(
      Object.entries(manifest).map(([path, entry]: [string, RouteEntry]) => ({
        path,
        label: entry.label,
        icon: entry.icon,
      }))
    );
  }
}
