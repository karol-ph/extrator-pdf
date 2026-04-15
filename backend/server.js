const express = require("express");
const multer = require("multer");
const path = require("path");

const extractPDF = require("./extract");

const app = express();

// liberar frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// liberar assets
app.use("/assets",
    express.static(path.join(__dirname, "../assets"))
);

// configurar upload
const upload = multer({
    dest: path.join(__dirname, "../uploads")
});

// rota upload
app.post("/upload",
    upload.single("pdf"),
    async (req, res) => {

        try {

            console.log("Arquivo recebido");

            if (!req.file) {

                return res
                    .status(400)
                    .json({
                        erro: "Nenhum arquivo enviado"
                    });

            }

            const filePath =
                req.file.path;

            const dados =
                await extractPDF(filePath);

            console.log(
                "Dados extraídos:",
                dados.length
            );

            res.json(dados);

        } catch (erro) {

            console.error(erro);

            res.status(500).json({
                erro: "Erro ao processar PDF"
            });

        }

    }
);

// iniciar servidor

const PORT =
    process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(
        "Servidor rodando"
    );

});