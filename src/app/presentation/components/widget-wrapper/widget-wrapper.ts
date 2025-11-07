import {
  ChangeDetectionStrategy,
  Component,
  ComponentRef,
  Input,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { WidgetHost } from '../../directives/widget-host';
import { DashboardService } from '../../services/dashboard';
import { ActiveWidget } from '../../interfaces/widget-interfaces';

@Component({
  selector: 'app-widget-wrapper',
  imports: [CommonModule, WidgetHost],
  template: `
    <div class="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col h-full">
      <div class="flex justify-between items-center p-3 bg-gray-50 border-b border-gray-200">
        <h3 class="font-semibold text-gray-800">{{ title }}</h3>
        <button
          (click)="onRemove()"
          class="text-gray-400 hover:text-red-500 transition-colors rounded-full p-1 focus:outline-none focus:ring-2 focus:ring-red-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="w-5 h-5"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="p-4 grow">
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
