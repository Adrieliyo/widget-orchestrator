import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-news-widget',
  imports: [],
  template: `
    <div>
      <!-- News items -->
      <div class="space-y-4">
        <article
          class="border-l-4 border-blue-500 pl-3 hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <p class="text-sm font-medium text-gray-900 mb-1">
            Angular v19 presenta nuevas características
          </p>
          <span class="text-xs text-gray-500">Hace 2 horas</span>
        </article>

        <article
          class="border-l-4 border-purple-500 pl-3 hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <p class="text-sm font-medium text-gray-900 mb-1">
            TailwindCSS v4.0 entra en beta pública
          </p>
          <span class="text-xs text-gray-500">Hace 4 horas</span>
        </article>

        <article
          class="border-l-4 border-green-500 pl-3 hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <p class="text-sm font-medium text-gray-900 mb-1">Angular CDK líder en drag-and-drop</p>
          <span class="text-xs text-gray-500">Hace 6 horas</span>
        </article>
      </div>

      <!-- Read more -->
      <div class="pt-4 border-t border-gray-100 mt-4">
        <button class="text-sm text-blue-600 hover:text-blue-700 transition-colors font-medium">
          Ver todas las noticias →
        </button>
      </div>
    </div>
  `,
  styleUrl: './news-widget.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsWidget {}
