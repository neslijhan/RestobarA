import { createApp } from "./app";
async function main() {
  const app = await createApp();
  const port = Number(process.env.RESTOBAR_PORT || 3000);
  await app.listen(port, "127.0.0.1");
  console.log("RESTOBAR API en " + (await app.getUrl()));
}
void main();
