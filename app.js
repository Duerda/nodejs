const express = require("express");
const path = require("path");
const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

// PRINCIPAIS ROTAS
const indexRouter = require("./routes/index");
const categoriaRouter = require("./routes/categorias");
const alunoRouter = require("./routes/alunos");
const cursoRouter = require("./routes/curso");

//ROTAS
app.use("/", indexRouter);
app.use("/categorias", categoriaRouter);
app.use("/alunos", alunoRouter);
app.use("/curso", cursoRouter);

//equipe
app.get("/equipe", (req, res) => {
    res.render("base", {
        title: "Equipe",
        view: "equipe",
    });
});

// Iniciar o servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor em execução na porta ${PORT}`);
});
