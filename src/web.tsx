import { Hono } from "hono";

export const web = new Hono().basePath("/web");
web.get("/", (c) => {
  const html = (
    <html>
      <head>
        <title>Ini kode html</title>
      </head>
      <body>
        <h1>Ini Title</h1>
      </body>
    </html>
  );
  return c.html(html);
});
