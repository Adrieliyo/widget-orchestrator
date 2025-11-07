import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-news-widget',
  imports: [],
  template: `
    <ul class="space-y-3">
      <li class="border-b pb-2 text-sm text-gray-700">
        Anuncian nuevas características en Angular v19.
      </li>
      <li class="border-b pb-2 text-sm text-gray-700">TailwindCSS v4.0 entra en beta pública.</li>
      <li class="text-sm text-gray-700">
        El CDK de Angular sigue siendo la mejor opción para drag-and-drop.
      </li>
    </ul>
  `,
  styleUrl: './news-widget.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsWidget {}
