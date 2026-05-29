const express = require("express");

const cors = require("cors");

const fs = require("fs");

const path = require("path");

const app = express();

const PORT = 4000;

app.use(cors());

app.use(express.json());

const USERS_FILE =
  path.join(__dirname, "users.json");

if (!fs.existsSync(USERS_FILE)) {

  fs.writeFileSync(
    USERS_FILE,
    "[]"
  );
}

app.post("/api/register", (req, res) => {

  const {
    firstName,
    lastName,
    email,
    password,
  } = req.body;

  const users =
    JSON.parse(
      fs.readFileSync(
        USERS_FILE,
        "utf8"
      )
    );

  const existingUser =
    users.find(
      (user) =>
        user.email === email
    );

  if (existingUser) {

    return res.status(400).json({
      message:
        "El usuario ya existe",
    });
  }

  const newUser = {
    id: Date.now().toString(),

    firstName,

    lastName,

    email,

    password,

    isAdmin: false,
  };

  users.push(newUser);

  fs.writeFileSync(
    USERS_FILE,
    JSON.stringify(users, null, 2)
  );

  res.status(201).json({
    message:
      "Usuario registrado",
  });
});

app.post("/api/login", (req, res) => {

  const {
    email,
    password,
  } = req.body;

  const users =
    JSON.parse(
      fs.readFileSync(
        USERS_FILE,
        "utf8"
      )
    );

  const user =
    users.find(
      (u) =>
        u.email === email &&
        u.password === password
    );

  if (!user) {

    return res.status(401).json({
      message:
        "Credenciales inválidas",
    });
  }

  res.status(200).json({
    user,
  });
});

app.listen(PORT, () => {

  console.log(
    `Servidor corriendo en http://localhost:${PORT}`
  );
});