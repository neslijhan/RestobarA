import { Component, inject, signal } from "@angular/core";
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { IonContent } from "@ionic/angular/standalone";
import { Session } from "../../core/session";
import { Icon } from "../../shared/ui/icon";
@Component({
  selector: "rb-login",
  imports: [IonContent, ReactiveFormsModule, Icon],
  template: ` <ion-content
    ><main class="login-layout">
      <section class="login-brand">
        <a class="brand"
          ><span class="brand-mark"><rb-icon name="restaurant-outline" /></span
          >restobar<span class="brand-dot">.</span></a
        >
        <div>
          <span class="eyebrow">MENOS FRICCIÓN. MEJOR SERVICIO.</span>
          <h1>Todo en su mesa.<br />Todo en orden.</h1>
          <p>
            Más tiempo para tus clientes.<br />Una mejor experiencia para tu
            equipo.
          </p>
          <div class="brand-art">
            <rb-icon name="restaurant-outline" /><span
              >El buen servicio empieza aquí.</span
            >
          </div>
        </div>
        <small>Diseñado para el ritmo de tu restobar.</small>
      </section>
      <section class="login-form">
        <form [formGroup]="form" (ngSubmit)="login()">
          <span class="eyebrow">BIENVENIDO A TU TURNO</span>
          <h2>Qué bueno verte de nuevo</h2>
          <p>Ingresa para empezar a atender.</p>
          <label
            >Empresa<input
              formControlName="company"
              autocomplete="organization"
          /></label>
          <label
            >Usuario<input
              formControlName="username"
              autocomplete="username"
              placeholder="Tu usuario" /></label
          ><label
            >Contraseña
            <div class="password-field">
              <input
                aria-label="Contraseña"
                formControlName="password"
                [type]="visible() ? 'text' : 'password'"
                autocomplete="current-password"
                placeholder="Tu contraseña"
              /><button type="button" (click)="visible.set(!visible())">
                {{ visible() ? "Ocultar" : "Mostrar" }}
              </button>
            </div></label
          ><button
            class="text-button"
            type="button"
            (click)="recovery.set(true)"
          >
            ¿Olvidaste tu contraseña?
          </button>
          @if (recovery()) {
            <p role="status">
              En esta demo no se envían correos. Usa carlos / demo.
            </p>
          }
          @if (error()) {
            <p class="error" role="alert">{{ error() }}</p>
          }
          <button class="primary full" [disabled]="busy()">
            {{ busy() ? "Iniciando sesión…" : "Iniciar sesión"
            }}<rb-icon name="chevron-forward-outline" />
          </button>
          <div class="demo-note">
            <strong>Explora la experiencia</strong>
            <p>
              Usuario: <b>carlos</b> o <b>andrea</b> · Contraseña: <b>demo</b>
            </p>
            <small>Empresa de prueba: empresa-a.</small>
          </div>
        </form>
        <small>RESTOBAR · Tu servicio, en orden.</small>
      </section>
    </main></ion-content
  >`,
})
export class LoginPage {
  private session = inject(Session);
  private router = inject(Router);
  form = new FormGroup({
    company: new FormControl("empresa-a", {
      nonNullable: true,
      validators: Validators.required,
    }),
    username: new FormControl("", {
      nonNullable: true,
      validators: Validators.required,
    }),
    password: new FormControl("", {
      nonNullable: true,
      validators: Validators.required,
    }),
  });
  busy = signal(false);
  error = signal("");
  visible = signal(false);
  recovery = signal(false);
  async login() {
    if (this.busy()) return;
    if (this.form.invalid) {
      this.error.set("Completa la empresa, el usuario y la contraseña.");
      return;
    }
    this.busy.set(true);
    this.error.set("");
    try {
      await this.session.login(
        this.form.getRawValue().company,
        this.form.getRawValue().username,
        this.form.getRawValue().password,
      );
      await this.router.navigateByUrl("/pos");
    } catch (e) {
      this.error.set(
        e instanceof Error ? e.message : "No se pudo iniciar sesión.",
      );
    } finally {
      this.busy.set(false);
    }
  }
}
