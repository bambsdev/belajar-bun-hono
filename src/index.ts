import { Hono } from "hono";
import { basicAuth } from "hono/basic-auth";
import { getCookie, setCookie } from "hono/cookie";
import { HTTPException } from "hono/http-exception";
import { requestId } from "hono/request-id";
import { web } from "./web";
import { zValidator } from "@hono/zod-validator";
import z from "zod";

const app = new Hono();

class MyException extends Error {}

app.onError(async (err, c) => {
  if (err instanceof HTTPException) {
    return err.getResponse();
  }
  if (err instanceof MyException) {
    return c.body(JSON.stringify({ error: "Ups" }), 400);
  }
  c.status(500);
  return c.text("ups");
});

app.get("/ups", (c) => {
  throw new MyException();
});

app.get("/hello/:name", (c) => {
  const name = c.req.param("name");
  return c.text(`Hello ${name}`);
});

app.get("/wild/*/card", (c) => {
  return c.text("GET /wild/*/card");
});

app.post("/hello", (c) => {
  return c.text("Hello");
});

app.get("/products/:id{[0-9]+}", async (c) => {
  let id = c.req.param("id");
  return c.text(`Products ${id}`);
});

app.get("/posts/:filename{.+\\.png}", async (c) => {
  let file = c.req.param("filename");
  return c.text(`filename ${file}`);
});

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

const book = new Hono().basePath("/api");

book.get("/book", (c) => {
  return c.body("book");
});

app.route("/", book);

app.get("/context.json", (c) => {
  return c.json({
    first_name: "Ibrohim",
    last_name: "Sairony",
  });
});

app.post("/users", async (c) => {
  let json = await c.req.json<{ name: string }>();
  return c.json(json);
});

app.get("/users", async (c) => {
  let page = c.req.param("page");
  let size = c.req.param("size");
  return c.text(`User with page ${page} and size ${size}`);
});

app.get("/say-hello", async (c) => {
  let name = c.req.query("name");
  if (!name) {
    throw new HTTPException(400, {
      res: new Response(
        JSON.stringify({
          error: "name params must not empty",
        }),
        {
          status: 400,
          headers: {
            Author: "Ibrohim",
            "content-type": "Application/json",
          },
        },
      ),
    });
  }
  return c.text(name);
});

const admin = new Hono().basePath("/admin");
admin.use(async (c, next) => {
  let token = c.req.header("Authorization");
  if (!token) {
    throw new HTTPException(400);
  }
  await next();
});
admin.get("/a", (c) => c.text("a"));
admin.get("/b", (c) => c.text("b"));
admin.get("/c", (c) => c.text("c"));

app.route("/", admin);

const operation = new Hono().basePath("/operation");
operation.use(
  basicAuth({
    username: "admin",
    password: "admin",
  }),
);
operation.use(requestId());
operation.get("/a", (c) => c.text(`Operation a ${c.get("requestId")}`));
operation.get("/b", (c) => c.text(`Operation b ${c.get("requestId")}`));
operation.get("/c", (c) => c.text(`Operation c ${c.get("requestId")}`));

app.route("/", operation);

app.get("/cookie/set", (c) => {
  let value = c.req.query("value") as string;
  setCookie(c, "Hono-Cookie", value, { path: "/" });
  return c.text(`success set cookie ${value}`);
});
app.get("/cookie/get", (c) => {
  let cookie = getCookie(c, "Hono-Cookie");
  return c.text(`cookie ${cookie}`);
});
app.route("/", web);

app.post(
  "/login",
  zValidator(
    "json",
    z.object({
      username: z.string().min(3).max(10),
      password: z.string().min(3).max(10),
    }),
  ),
  async (c) => {
    const body = await c.req.json();
    return c.json({
      data: `Hello ${body}`,
    });
  },
);
export default app;
