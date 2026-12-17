import { Injectable, signal } from "@angular/core";
@Injectable({ providedIn: "root" })
export class Session {
  readonly user = signal<string | null>(null);
  async login(username: string, password: string) {
    await new Promise((r) => setTimeout(r, 350));
    if (
      !["carlos", "andrea"].includes(username.toLowerCase()) ||
      password !== "demo"
    )
      throw new Error("Usa carlos o andrea y la contraseña demo.");
    this.user.set(username.toLowerCase() === "carlos" ? "Carlos" : "Andrea");
  }
  logout() {
    this.user.set(null);
  }
}
