import "reflect-metadata";
import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpException,
  Injectable,
  Module,
  Param,
  Post,
  OnModuleDestroy,
  UnauthorizedException,
  NotFoundException,
} from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { catalog } from "../../src/app/core/catalog";
import { Store, User } from "./store";
import { Conflict } from "./order";

const login = z.strictObject({
  company: z.literal("empresa-a"),
  username: z.enum(["carlos", "andrea"]),
  password: z.literal("demo"),
});
const action = z.discriminatedUnion("kind", [
  z.strictObject({
    kind: z.literal("add"),
    productId: z.string().min(1),
    quantity: z.int().min(1).max(99),
    variant: z.string().max(80),
    extra: z.boolean(),
    note: z.string().max(240),
    editId: z.uuid().optional(),
  }),
  z.strictObject({
    kind: z.literal("quantity"),
    lineId: z.uuid(),
    delta: z.union([z.literal(1), z.literal(-1)]),
  }),
  z.strictObject({ kind: z.enum(["confirm", "prebill", "cancel", "reopen"]) }),
]);
const request = z.strictObject({ version: z.int().positive(), action });

@Injectable()
class Restaurant implements OnModuleDestroy {
  private store = new Store(process.env.RESTOBAR_DB || "data/restobar.sqlite");
  private sessions = new Map<string, User>();
  onModuleDestroy() {
    this.store.close();
  }
  login(input: unknown) {
    const parsed = login.safeParse(input);
    if (!parsed.success)
      throw new UnauthorizedException(
        "Revisa la empresa, el usuario y la contraseña.",
      );
    const user = {
      tenant: parsed.data.company,
      name: parsed.data.username === "carlos" ? "Carlos" : "Andrea",
    };
    const token = randomUUID();
    this.sessions.set(token, user);
    return { token, name: user.name };
  }
  user(auth: string) {
    const user =
      auth?.startsWith("Bearer ") && this.sessions.get(auth.slice(7));
    if (!user) throw new UnauthorizedException("Vuelve a iniciar sesión.");
    return user;
  }
  logout(auth: string) {
    this.sessions.delete(auth?.replace(/^Bearer /, ""));
  }
  list(auth: string) {
    return { tables: this.store.list(this.user(auth)), products: catalog() };
  }
  detail(auth: string, id: string) {
    const state = this.store.get(this.user(auth), id);
    if (!state) throw new NotFoundException("Mesa no asignada.");
    return state;
  }
  update(auth: string, id: string, input: unknown) {
    const user = this.user(auth);
    const parsed = request.safeParse(input);
    if (!parsed.success)
      throw new HttpException(
        "Revisa los datos del pedido. La cantidad debe estar entre 1 y 99.",
        400,
      );
    try {
      return this.store.update(
        user,
        id,
        parsed.data.version,
        parsed.data.action,
      );
    } catch (error) {
      if (error instanceof Conflict)
        throw new HttpException(error.message, 409);
      throw error;
    }
  }
}
@Controller("api/v1")
class RestaurantController {
  constructor(private readonly restaurant: Restaurant) {}
  @Post("session")
  @HttpCode(200)
  login(@Body() body: unknown) {
    return this.restaurant.login(body);
  }
  @Post("logout")
  @HttpCode(204)
  logout(@Headers("authorization") auth: string) {
    this.restaurant.logout(auth);
  }
  @Get("tables")
  list(@Headers("authorization") auth: string) {
    return this.restaurant.list(auth);
  }
  @Get("tables/:id")
  detail(@Headers("authorization") auth: string, @Param("id") id: string) {
    return this.restaurant.detail(auth, id);
  }
  @Post("tables/:id/order")
  @HttpCode(200)
  update(
    @Headers("authorization") auth: string,
    @Param("id") id: string,
    @Body() body: unknown,
  ) {
    return this.restaurant.update(auth, id, body);
  }
}
@Module({ controllers: [RestaurantController], providers: [Restaurant] })
class AppModule {}
export async function createApp() {
  const app = await NestFactory.create(AppModule, {
    logger: ["error", "warn"],
  });
  app.enableShutdownHooks();
  app.getHttpAdapter().getInstance().disable("x-powered-by");
  return app;
}
