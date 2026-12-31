/** RESTOBAR · OpenAPI 3.0.3 · API local /api/v1. Tipos HTTP derivados de openapi.json. */
export type Login = {
  company: "empresa-a";
  username: "carlos" | "andrea";
  password: "demo";
};

export type Session = {
  /** Token de sesión en memoria. Caduca al reiniciar el servidor o cerrar sesión. · UUID */
  token: string;
  name: "Carlos" | "Andrea";
};

export type Table = {
  id: string;
  tenantId: "empresa-a";
  branchId: "centro";
  zone: "Principal" | "Terraza" | "VIP" | "Barra";
  /** Enteros desde 1 */
  capacity: number;
  status: "Libre" | "Ocupada" | "Por cobrar";
  waiter: "Carlos" | "Andrea";
};

export type Product = {
  id: string;
  name: string;
  description: string;
  category: string;
  /** Precio unitario en céntimos de sol (PEN). · Enteros desde 0 */
  price: number;
  station: "Cocina" | "Barra";
  available: boolean;
  variants?: string[];
  image?: string;
};

export type Line = {
  /** UUID */
  id: string;
  productId: string;
  name: string;
  /** Precio unitario en céntimos de sol (PEN). · Enteros desde 0 */
  price: number;
  /** Enteros desde 1 hasta 99 */
  quantity: number;
  configuration: string;
  note: string;
  station: "Cocina" | "Barra";
};

export type PrintJob = {
  /** UUID */
  id: string;
  station: "Cocina" | "Barra";
  status: "Enviada (simulada)";
  copy: false;
};

export type Round = {
  /** UUID */
  id: string;
  lines: Line[];
  jobs: PrintJob[];
  /** Hora local formateada en es-PE. */
  time: string;
};

/** Null cuando la mesa está Libre. */
export type Account = {
  tableId: string;
  draft: Line[];
  rounds: Round[];
  status: "Abierta" | "Por cerrar";
  history: string[];
} | null;

export type TableState = {
  table: Table;
  /** Versión vigente. Cada acción aceptada incrementa la versión en uno. · Enteros desde 1 */
  version: number;
  account: Account;
};

export type AssignedTables = {
  tables: TableState[];
  products: Product[];
};

export type Add = {
  kind: "add";
  productId: string;
  /** Enteros desde 1 hasta 99 */
  quantity: number;
  /** Elegir una variante del catálogo o enviar una cadena vacía si el producto no tiene variantes. · Máximo 80 caracteres */
  variant: string;
  /** Extra de queso por 400 céntimos, solo en productos con variantes. */
  extra: boolean;
  /** Máximo 240 caracteres */
  note: string;
  /** ID de la línea del borrador que se sustituirá. Omitir para agregar. · UUID */
  editId?: string;
};

export type Quantity = {
  kind: "quantity";
  /** UUID */
  lineId: string;
  /** Al llegar a cero se retira la línea del borrador. */
  delta: -1 | 1;
};

export type SimpleAction = {
  kind: "confirm" | "prebill" | "reopen" | "cancel";
};

export type OrderRequest = {
  /** Enteros desde 1 */
  version: number;
  action: Add | Quantity | SimpleAction;
};

export type Error = {
  statusCode: number;
  message: string;
  error?: string;
};

export type OrderAction = OrderRequest["action"];

/** never indica que la operación carece de cuerpo o parámetros de ruta. */
export interface ApiContract {
  login: {
    method: "POST";
    path: "/session";
    params: never;
    body: Login;
    responses: { 200: Session; 400: Error; 401: Error };
  };
  logout: {
    method: "POST";
    path: "/logout";
    params: never;
    body: never;
    responses: { 204: void };
  };
  listTables: {
    method: "GET";
    path: "/tables";
    params: never;
    body: never;
    responses: { 200: AssignedTables; 401: Error };
  };
  getTable: {
    method: "GET";
    path: "/tables/{id}";
    params: { id: string };
    body: never;
    responses: { 200: TableState; 401: Error; 404: Error };
  };
  submitOrder: {
    method: "POST";
    path: "/tables/{id}/order";
    params: { id: string };
    body: OrderRequest;
    responses: { 200: TableState; 400: Error; 401: Error; 409: Error };
  };
}
