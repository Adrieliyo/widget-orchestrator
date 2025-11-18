import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ComponentRef,
  Input,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { WidgetHost } from '../../directives/widget-host';
import { ActiveWidget } from '../../interfaces/widget-interfaces';
import { DashboardService } from '../../services/dashboard';

@Component({
  selector: 'app-widget-wrapper',
  imports: [CommonModule, WidgetHost],
  template: `
    <div
      class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow duration-200 min-h-[280px]"
    >
      <!-- Header -->
      <div class="flex justify-between items-center p-4 bg-gray-50 border-b border-gray-200">
        <h3 class="font-medium text-gray-900 text-base">{{ title }}</h3>

        <!-- Action buttons -->
        <div class="flex items-center space-x-2">
          <!-- Drag handle -->
          <div class="text-gray-400 cursor-move p-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-4 h-4"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
              />
            </svg>
          </div>

          <!-- Remove button -->
          <button
            (click)="onRemove()"
            class="text-gray-400 hover:text-red-600 transition-colors duration-200 rounded p-1 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-4 h-4"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Content area -->
      <div class="p-6 flex-1 flex flex-col justify-center">
        <ng-template appWidgetHost></ng-template>
      </div>
    </div>
  `,
  styleUrl: './widget-wrapper.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WidgetWrapper implements OnInit, OnDestroy {
  @Input() widget!: ActiveWidget;
  @ViewChild(WidgetHost, { static: true }) widgetHost!: WidgetHost;

  title: string = 'Widget';
  private componentRef?: ComponentRef<any>;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.title = this.dashboardService.getWidgetTitle(this.widget.widgetId);
    this.loadComponent();
  }

  loadComponent() {
    // Obtener el tipo de componente desde el servicio
    const componentType = this.dashboardService.getComponentType(this.widget.widgetId);
    if (!componentType) {
      console.error(`Component type not found for ${this.widget.widgetId}`);
      return;
    }

    // Obtener el punto de anclaje
    const viewContainerRef = this.widgetHost.viewContainerRef;
    viewContainerRef.clear();

    // Crear e inyectar el componente dinámicamente
    this.componentRef = viewContainerRef.createComponent(componentType);

    // Opcional: Pasar datos al componente
    // (this.componentRef.instance as IWidgetComponent).data = ...;
  }

  onRemove() {
    this.dashboardService.removeWidget(this.widget.instanceId);
  }

  ngOnDestroy() {
    // Limpiar la referencia del componente cuando el wrapper se destruye
    if (this.componentRef) {
      this.componentRef.destroy();
    }
  }
}
