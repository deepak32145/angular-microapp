import { Component, ElementRef, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { ManifestLoaderService } from '../manifest-loader.service';

@Component({
  selector: 'app-remote-view',
  template: '<div class="loading" *ngIf="loading">Loading...</div>',
  standalone: true,
  styles: [`.loading { padding: 2rem; text-align: center; color: #666; font-size: 1rem; }`]
})
export class RemoteViewComponent implements OnInit, OnDestroy {
  loading = true;
  private sub!: Subscription;

  constructor(
    private loader: ManifestLoaderService,
    private host: ElementRef<HTMLElement>,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.sub = this.route.data.subscribe(async data => {
      this.loading = true;
      const routeKey = data['routeKey'] as string;
      try {
        const entry = await this.loader.loadRoute(routeKey);
        await customElements.whenDefined(entry.element);
        this.loading = false;
        this.host.nativeElement.innerHTML = '';
        const el = document.createElement(entry.element);
        this.host.nativeElement.appendChild(el);
      } catch (err) {
        console.error(`Failed to load remote: ${routeKey}`, err);
        this.loading = false;
        this.host.nativeElement.innerHTML = `<p style="color:red;padding:2rem">Failed to load module.</p>`;
      }
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
