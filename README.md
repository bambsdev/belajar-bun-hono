# 🎉 Belajar Bun Hono

Proyek ini adalah rangkuman dari perjalanan belajar saya menggunakan Bun dan Hono. Dokumen ini mencakup konsep-konsep kunci yang telah saya pelajari, disajikan dengan cara yang mudah dipahami.

## 📜 Daftar Isi

- [Dasar-dasar Hono](#-dasar-dasar-hono)
- [Routing](#-routing)
- [Penanganan Request](#-penanganan-request)
- [Middleware](#-middleware)
- [Penanganan Error](#-penanganan-error)
- [Cookies](#-cookies)
- [JSX di Hono](#-jsx-di-hono)
- [Validasi dengan Zod](#-validasi-dengan-zod)

---

## ✨ Dasar-dasar Hono

Bagian ini mencakup fundamental dalam menggunakan Hono, mulai dari inisialisasi hingga memberikan respon.

| Konsep | Contoh Kode | Keterangan |
| --- | --- | --- |
| **Inisialisasi Hono** | `const app = new Hono()` | Membuat instance baru dari aplikasi Hono. |
| **Membuat Route** | `app.get("/", (c) => c.text("Hello!"))` | Mendefinisikan route untuk metode GET pada path root. |
| **Respon Teks** | `return c.text("Hello Hono!")` | Mengirim respon sebagai plain text. |
| **Respon JSON** | `return c.json({ key: "value" })` | Mengirim respon dalam format JSON. |
| **Respon HTML** | `return c.html("<h1>Title</h1>")` | Mengirim respon sebagai konten HTML. |

---

## 🗺️ Routing

Routing adalah tulang punggung aplikasi web. Hono menyediakan berbagai cara untuk mendefinisikan route.

| Fitur | Contoh Kode | Keterangan |
| --- | --- | --- |
| **Parameter Path** | `app.get("/hello/:name", ...)` | Mengambil nilai dinamis dari URL (`/hello/ibrohim`). |
| **Wildcard** | `app.get("/wild/*/card", ...)` | Mencocokkan segmen URL secara fleksibel. |
| **RegEx Constraint** | `app.get("/products/:id{[0-9]+}", ...)` | Membatasi parameter hanya untuk angka. |
| **Grup Route** | `const book = new Hono().basePath("/api")` | Mengelompokkan beberapa route di bawah satu base path. |
| **Query Parameter** | `let name = c.req.query("name")` | Mengambil data dari query string (`?name=Hono`). |

---

## 📥 Penanganan Request

Mengelola data yang masuk dari klien adalah bagian penting dari setiap aplikasi backend.

| Operasi | Contoh Kode | Keterangan |
| --- | --- | --- |
| **Baca Body JSON** | `let json = await c.req.json()` | Mem-parsing body request sebagai JSON. |
| **Baca Header**| `let token = c.req.header("Authorization")` | Mengambil nilai dari header request. |
| **Baca Parameter** | `let id = c.req.param("id")` | Mendapatkan nilai dari parameter path. |

---

## 🔗 Middleware

Middleware memungkinkan kita untuk menjalankan logika sebelum atau sesudah handler utama.

| Jenis | Contoh Kode | Keterangan |
| --- | --- | --- |
| **Custom Middleware** | `admin.use(async (c, next) => { ... })` | Membuat middleware sendiri untuk validasi atau logging. |
| **Basic Auth** | `basicAuth({ username: "a", password: "a" })` | Menambahkan otentikasi dasar. |
| **Request ID**| `requestId()` | Menambahkan ID unik untuk setiap request. |
| **Validator** | `zValidator("json", z.object({...}))` | Memvalidasi data masuk menggunakan Zod. |

---

## ❌ Penanganan Error

Hono menyediakan cara yang elegan untuk menangani error yang terjadi di dalam aplikasi.

| Mekanisme | Contoh Kode | Keterangan |
| --- | --- | --- |
| **Global Error Handler** | `app.onError(async (err, c) => { ... })` | Menangkap semua error yang tidak tertangani. |
| **HTTP Exception** | `throw new HTTPException(400, ...)` | Melempar error HTTP standar dengan pesan custom. |
| **Custom Exception** | `class MyException extends Error {}` | Membuat class error sendiri untuk logika bisnis. |

---

## 🍪 Cookies

Mengelola state di sisi klien menggunakan cookies sangat mudah dengan Hono.

| Operasi | Contoh Kode | Keterangan |
| --- | --- | --- |
| **Set Cookie** | `setCookie(c, "Hono-Cookie", "value")` | Menyimpan nilai ke dalam cookie di browser klien. |
| **Get Cookie**| `let cookie = getCookie(c, "Hono-Cookie")` | Membaca nilai dari cookie yang dikirim klien. |

---

## 🖼️ JSX di Hono

Hono mendukung penggunaan JSX untuk membuat respon HTML secara dinamis dan terstruktur.

| Fitur | Contoh Kode | Keterangan |
| --- | --- | --- |
| **Setup Route**| `web.get("/", (c) => { ... })` | Membuat route yang akan mengembalikan HTML. |
| **Render JSX** | `const html = (<html>...</html>)` | Menulis sintaks JSX langsung di dalam file `.tsx`. |
| **Return HTML** | `return c.html(html)` | Mengirim hasil render JSX sebagai respon HTML. |

---

## 🛡️ Validasi dengan Zod

Integrasi dengan Zod memungkinkan validasi skema data yang kuat dan mudah.

| Fitur | Contoh Kode | Keterangan |
| --- | --- | --- |
| **Skema Zod**| `z.object({ username: z.string() })` | Mendefinisikan aturan validasi untuk sebuah objek. |
| **zValidator** | `zValidator("json", schema)` | Menerapkan skema validasi pada body request JSON. |
| **Penanganan Validasi** | Otomatis | Jika validasi gagal, Hono akan mengirim respon error 400. |

---

### Instalasi dan Menjalankan Proyek

Untuk memulai proyek ini di lingkungan lokal Anda, ikuti langkah-langkah berikut:

**Install dependencies:**
```sh
bun install
```

**Run development server:**
```sh
bun run dev
```

Aplikasi akan berjalan di `http://localhost:3000`.
