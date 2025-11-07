import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { WidgetWrapper } from '../../components/widget-wrapper/widget-wrapper';
import { DashboardService } from '../../services/dashboard';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, DragDropModule, WidgetWrapper],
  template: `
    <div class="bg-gray-100 p-6 min-h-screen">
      <div class="mb-6 p-4 bg-white rounded-lg shadow-md">
        <h2 class="text-xl font-bold mb-3 text-gray-800">Añadir Widget</h2>
        <div class="flex flex-wrap gap-2">
          @for (widget of availableWidgets; track widget.id) {
          <button
            (click)="onAddWidget(widget.id)"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Añadir {{ widget.title }}
          </button>
          }
        </div>
      </div>

      <h2 class="text-xl font-bold mb-3 text-gray-800">Mi Dashboard</h2>
      <div
        cdkDropList
        [cdkDropListData]="(activeWidgets$ | async) || []"
        (cdkDropListDropped)="onWidgetDropped($event)"
        class="flex flex-wrap -mx-3 min-h-[200px]"
      >
        @for (widget of activeWidgets$ | async; track widget.instanceId) {
        <div cdkDrag class="w-full md:w-1/2 lg:w-1/3 p-3 cursor-move">
          <app-widget-wrapper [widget]="widget"></app-widget-wrapper>

          <div
            *cdkDragPlaceholder
            class="bg-gray-300 border-2 border-dashed border-gray-400 rounded-lg h-full min-h-[150px]"
          ></div>
        </div>
        } @if ((activeWidgets$ | async)?.length === 0) {
        <div class="w-full text-center p-10 bg-white rounded-lg shadow-md">
          <p class="text-gray-500 text-lg">Tu dashboard está vacío.</p>
          <p class="text-gray-400">Añade un widget para empezar.</p>
        </div>
        }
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
