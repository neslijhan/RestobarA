import "zone.js";
import { bootstrapApplication } from "@angular/platform-browser";
import { provideZoneChangeDetection } from "@angular/core";
import { provideRouter, RouteReuseStrategy } from "@angular/router";
import {
  IonicRouteStrategy,
  provideIonicAngular,
} from "@ionic/angular/standalone";
import { App } from "./app/app";
import { routes } from "./app/routes";
import { RESTAURANT } from "./app/core/contracts";
import { RestaurantMock } from "./app/mocks/services/restaurant.mock";
bootstrapApplication(App, {
  providers: [
    provideZoneChangeDetection(),
    provideIonicAngular({ mode: "md" }),
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideRouter(routes),
    { provide: RESTAURANT, useClass: RestaurantMock },
  ],
}).catch(console.error);
