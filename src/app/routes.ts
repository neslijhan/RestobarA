import { inject } from "@angular/core";
import { Router, Routes } from "@angular/router";
import { Session } from "./core/session";
export const routes: Routes = [
  {
    path: "login",
    loadComponent: () =>
      import("./features/auth/login.page").then((m) => m.LoginPage),
  },
  {
    path: "pos",
    canActivate: [
      () =>
        inject(Session).user()
          ? true
          : inject(Router).createUrlTree(["/login"]),
    ],
    loadComponent: () =>
      import("./features/pos/pos.page").then((m) => m.PosPage),
  },
  { path: "", pathMatch: "full", redirectTo: "pos" },
  { path: "**", redirectTo: "pos" },
];
