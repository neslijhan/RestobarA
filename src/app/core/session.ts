import { Injectable, signal } from "@angular/core";
@Injectable({ providedIn: "root" })
export class Session {
  readonly user = signal<string | null>(sessionStorage.getItem("waiter"));
  async login(company: string, username: string, password: string) {
    const result = await this.request<{ name: string; token: string }>(
      "session",
      { company, username: username.trim().toLowerCase(), password },
    );
    sessionStorage.setItem("waiter", result.name);
    sessionStorage.setItem("session", result.token);
    this.user.set(result.name);
  }
  private clear() {
    sessionStorage.removeItem("waiter");
    sessionStorage.removeItem("session");
    this.user.set(null);
  }
  async logout() {
    try {
      await this.send("logout", {});
    } finally {
      this.clear();
    }
  }
  async request<T>(path: string, body?: object): Promise<T> {
    return (await this.send(path, body)).json();
  }
  private async send(path: string, body?: object): Promise<Response> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    const token = sessionStorage.getItem("session");
    if (token) headers["Authorization"] = "Bearer " + token;
    const response = await fetch("/api/v1/" + path, {
      headers,
      method: body ? "POST" : "GET",
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    }).catch(() => {
      throw new Error("No se pudo conectar con el servidor. Reintenta.");
    });
    if (response.status === 401 && path !== "session") {
      this.clear();
      window.location.assign("/login");
    }
    if (!response.ok) {
      const error = await response.json().catch(() => null);
      throw new Error(
        typeof error?.message === "string"
          ? error.message
          : "No se pudo conectar con el servidor. Reintenta.",
      );
    }
    return response;
  }
}
