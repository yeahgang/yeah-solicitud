const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static(path.join(__dirname, "public")));


app.post("/save", (req, res) => {
  const respuesta = (req.body.respuesta || "").trim();
  if (!respuesta) return res.json({ ok: false });

  const linea = `${new Date().toISOString()} - ${respuesta}\n`;

  try {
    fs.appendFileSync(path.join(__dirname, "respuestas.txt"), linea, "utf8");
    return res.json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false });
  }
});




app.get("/admin/login", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>Admin Login</title>
      <style>
        body { background:#111; color:#0f0; font-family: monospace; display:flex; justify-content:center; align-items:center; height:100vh; margin:0; }
        form { display:flex; flex-direction:column; background:#222; padding:30px; border-radius:15px; box-shadow:0 0 20px #000; }
        input { padding:10px; margin-bottom:15px; border-radius:10px; border:none; font-size:1rem; }
        button { padding:10px; border:none; border-radius:10px; background:#0f0; color:#000; font-weight:bold; cursor:pointer; transition:0.3s; }
        button:hover { background:#0c0; }
        h1 { margin-bottom:20px; text-align:center; }
      </style>
    </head>
    <body>
      <form method="POST" action="/admin/login">
        <h1>Login Admin</h1>
        <input type="password" name="password" placeholder="Contraseña" required />
        <button type="submit">Entrar</button>
      </form>
    </body>
    </html>
  `);
});


app.post("/admin/login", (req, res) => {
  const { password } = req.body;
  if (password !== "yeahgang4ever") {
    return res.send("<h1>fuera de aqui xivato</h1><a href='/admin/login'>Volver</a>");
  }

  let respuestas = "";
  try {
    respuestas = fs.readFileSync(path.join(__dirname, "respuestas.txt"), "utf8");
  } catch (err) {
    respuestas = "No hay respuestas aún.";
  }

  const respuestasHTML = respuestas
    .split("\n")
    .filter(line => line.trim() !== "")
    .map(line => `<li>${line}</li>`)
    .join("");

  res.send(`
    <html>
    <head>
      <title>Panel de Admin</title>
      <style>
        body { background:#111; color:#0f0; font-family: monospace; padding:30px; }
        h1 { text-align:center; margin-bottom:20px; }
        ul { background:#222; padding:20px; border-radius:15px; max-height:70vh; overflow-y:auto; list-style:none; }
        li { margin-bottom:10px; padding:5px; border-bottom:1px solid #0f0; }
        a { display:inline-block; margin-top:15px; color:#0f0; text-decoration:none; font-weight:bold; }
      </style>
    </head>
    <body>
      <h1>Panel de Admin</h1>
      <ul>${respuestasHTML}</ul>
      <a href="/admin/login">Cerrar sesión</a>
    </body>
    </html>
  `);
});


app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
