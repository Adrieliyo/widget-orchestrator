import { Injectable, Type } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { moveItemInArray } from '@angular/cdk/drag-drop';
import { WeatherWidget } from '../components/widgets/weather-widget/weather-widget';
import { NewsWidget } from '../components/widgets/news-widget/news-widget';
import { ActiveWidget, AvailableWidget } from '../interfaces/widget-interfaces';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  public readonly availableWidgets: AvailableWidget[] = [
    { id: 'weather', title: 'Clima', component: WeatherWidget },
    { id: 'news', title: 'Noticias', component: NewsWidget },
    // ...se pueden añadir más widgets aquí
  ];

  private activeWidgets = new BehaviorSubject<ActiveWidget[]>([]);
  public activeWidgets$ = this.activeWidgets.asObservable();

  constructor() {}

  // Añade un nuevo widget al lienzo
  addWidget(widgetId: string) {
    const newWidget: ActiveWidget = {
      // ID aleatorio para esta instancia específica
      instanceId: 'widget-' + Math.random().toString(36).substring(2, 9),
      widgetId: widgetId,
    };
    this.activeWidgets.next([...this.activeWidgets.getValue(), newWidget]);
  }

  // Elimina un widget del lienzo
  removeWidget(instanceId: string) {
    this.activeWidgets.next(
      this.activeWidgets.getValue().filter((w) => w.instanceId !== instanceId)
    );
  }

  // Mueve un widget (para drag-and-drop)
  moveWidget(previousIndex: number, newIndex: number) {
    const widgets = [...this.activeWidgets.getValue()];
    moveItemInArray(widgets, previousIndex, newIndex);
    this.activeWidgets.next(widgets);
  }

  // Helper para obtener el tipo de componente a partir de un ID
  getComponentType(widgetId: string): Type<any> | undefined {
    return this.availableWidgets.find((w) => w.id === widgetId)?.component;
  }

  // Helper para obtener el título a partir de un ID
  getWidgetTitle(widgetId: string): string {
    return this.availableWidgets.find((w) => w.id === widgetId)?.title || 'Widget';
  }
}
