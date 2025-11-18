import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { WidgetWrapper } from '../../components/widget-wrapper/widget-wrapper';
import { DashboardService } from '../../services/dashboard';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, DragDropModule, WidgetWrapper],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-6xl mx-auto px-4 py-8">
        <!-- Header Section -->
        <header class="mb-8">
          <h1 class="text-3xl font-semibold text-gray-900 mb-2">Dashboard</h1>
          <p class="text-gray-600">Gestiona y organiza tus widgets</p>
        </header>

        <!-- Widget Controls Section -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <h2 class="text-lg font-medium text-gray-900 mb-4">Añadir Widgets</h2>

          <div class="flex flex-wrap gap-3">
            @for (widget of availableWidgets; track widget.id) {
            <button
              (click)="onAddWidget(widget.id)"
              class="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="w-4 h-4 mr-2 text-gray-500"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              {{ widget.title }}
            </button>
            }
          </div>
        </div>

        <!-- Dashboard Section -->
        <div class="mb-8">
          <h2 class="text-lg font-medium text-gray-900 mb-6">Mis Widgets</h2>

          <div
            cdkDropList
            [cdkDropListData]="(activeWidgets$ | async) || []"
            (cdkDropListDropped)="onWidgetDropped($event)"
            class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[200px]"
          >
            @for (widget of activeWidgets$ | async; track widget.instanceId) {
            <div cdkDrag class="cursor-move">
              <app-widget-wrapper [widget]="widget"></app-widget-wrapper>

              <div
                *cdkDragPlaceholder
                class="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg h-full min-h-[250px] flex items-center justify-center"
              >
                <div class="text-gray-500 text-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    class="w-8 h-8 mx-auto mb-2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9"
                    />
                  </svg>
                  <p class="text-sm">Suelta aquí</p>
                </div>
              </div>
            </div>
            } @if ((activeWidgets$ | async)?.length === 0) {
            <div class="col-span-full">
              <div class="text-center py-12 bg-white rounded-lg border border-gray-200">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1"
                  stroke="currentColor"
                  class="w-16 h-16 mx-auto mb-4 text-gray-400"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"
                  />
                </svg>
                <h3 class="text-lg font-medium text-gray-900 mb-2">No hay widgets</h3>
                <p class="text-gray-600">Añade tu primer widget para comenzar</p>
              </div>
            </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './dashboard.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {
  // Usar inject() en lugar de constructor injection para evitar el error de inicialización
  private dashboardService = inject(DashboardService);

  // Observables y listas del servicio
  activeWidgets$ = this.dashboardService.activeWidgets$;
  availableWidgets = this.dashboardService.availableWidgets;

  onAddWidget(widgetId: string) {
    this.dashboardService.addWidget(widgetId);
  }

  // Corregir el tipo del evento
  onWidgetDropped(event: CdkDragDrop<any[]>) {
    this.dashboardService.moveWidget(event.previousIndex, event.currentIndex);
  }
}
