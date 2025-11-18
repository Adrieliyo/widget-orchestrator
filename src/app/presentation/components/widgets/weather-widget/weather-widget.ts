import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-weather-widget',
  imports: [],
  template: `
    <div>
      <!-- Main weather display -->
      <div class="flex items-center space-x-4 mb-6">
        <div class="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="w-6 h-6 text-white"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-6.364-.386 1.591-1.591M3 12h2.25m.386-6.364 1.591 1.591M12 12a2.25 2.25 0 0 0-2.25 2.25 2.25 2.25 0 0 0 2.25 2.25 2.25 2.25 0 0 0 2.25-2.25 2.25 2.25 0 0 0-2.25-2.25Z"
            />
          </svg>
        </div>

        <div>
          <div class="text-3xl font-bold text-gray-900 mb-1">28°C</div>
          <div class="text-gray-600">Soleado</div>
        </div>
      </div>

      <!-- Location -->
      <div class="flex items-center text-gray-700 mb-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="w-4 h-4 mr-2 text-gray-500"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
          />
        </svg>
        <span class="text-sm">Los Mochis, Sinaloa</span>
      </div>

      <!-- Weather details -->
      <div class="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
        <div class="text-center">
          <div class="text-xs text-gray-500 mb-1">Humedad</div>
          <div class="text-sm font-medium text-gray-900">65%</div>
        </div>
        <div class="text-center">
          <div class="text-xs text-gray-500 mb-1">Viento</div>
          <div class="text-sm font-medium text-gray-900">12 km/h</div>
        </div>
        <div class="text-center">
          <div class="text-xs text-gray-500 mb-1">UV</div>
          <div class="text-sm font-medium text-gray-900">Alto</div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './weather-widget.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeatherWidget {}
