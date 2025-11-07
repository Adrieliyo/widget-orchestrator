import { Type } from '@angular/core';

// Define la estructura de un widget disponible
export interface AvailableWidget {
  id: string;
  title: string;
  component: Type<any>;
}

// Define la estructura de un widget activo en el lienzo
export interface ActiveWidget {
  instanceId: string;
  widgetId: string;
}
