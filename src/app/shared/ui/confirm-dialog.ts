import {
  AfterViewInit,
  Component,
  ElementRef,
  input,
  output,
  viewChild,
} from "@angular/core";
@Component({
  selector: "rb-confirm-dialog",
  template: `<dialog
    #panel
    aria-labelledby="dialog-title"
    aria-describedby="dialog-message"
    (cancel)="dismiss($event)"
  >
    <h2 id="dialog-title">{{ title() }}</h2>
    <p id="dialog-message">{{ message() }}</p>
    @if (error()) {
      <p class="error" role="alert">{{ error() }}</p>
    }
    @if (busy()) {
      <p role="status">Confirmando…</p>
    }
    <button
      class="full"
      autofocus
      [disabled]="busy()"
      (click)="dismissed.emit()"
    >
      {{ dismissLabel() }}
    </button>
    <button class="full danger" [disabled]="busy()" (click)="confirmed.emit()">
      {{ confirmLabel() }}
    </button>
  </dialog>`,
  styles: `
    dialog {
      background: var(--surface);
      color: var(--text);
      width: min(420px, calc(100% - 32px));
      border: 0;
      border-radius: 16px;
      padding: var(--s6);
      max-height: 90dvh;
    }
    dialog::backdrop {
      background: rgba(10, 28, 37, 0.55);
    }
    button {
      margin-top: var(--s3);
    }
    @media (max-width: 767px) {
      dialog {
        margin: auto 0 0;
        width: 100%;
        max-width: none;
        border-radius: 20px 20px 0 0;
        padding-bottom: max(var(--s6), env(safe-area-inset-bottom));
      }
    }
  `,
})
export class ConfirmDialog implements AfterViewInit {
  title = input.required<string>();
  message = input.required<string>();
  confirmLabel = input.required<string>();
  dismissLabel = input.required<string>();
  busy = input(false);
  error = input("");
  confirmed = output<void>();
  dismissed = output<void>();
  private panel = viewChild.required<ElementRef<HTMLDialogElement>>("panel");
  ngAfterViewInit() {
    this.panel().nativeElement.showModal();
  }
  dismiss(event: Event) {
    event.preventDefault();
    if (!this.busy()) this.dismissed.emit();
  }
}
