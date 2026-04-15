const fs = require("fs");
const pdfParse = require("pdf-parse");

async function extractPDF(filePath) {

    try {

        const buffer =
            fs.readFileSync(filePath);

        const data =
            await pdfParse(buffer);

        console.log("===== TEXTO DO PDF =====");
        console.log(data.text);
        console.log("===== FIM TEXTO =====");

        const linhas =
            data.text.split("\n");

        let produtos = [];

        linhas.forEach(linha => {

            linha = linha.trim();

            if (!linha) return;

            /*
            Aceita formatos como:

            1CEBOLA KG
            2 ALHO KG
            10 BATATA LAVADA
            */

            const match =
                linha.match(/^(\d+)\s*(.*)$/);

            if (match) {

                produtos.push({

                    codigo: match[1],

                    nome: match[2]

                });

            }

        });

        console.log(
            "Produtos encontrados:",
            produtos.length
        );

        return produtos;

    } catch (erro) {

        console.error(
            "Erro ao extrair PDF:",
            erro
        );

        return [];

    }

}

module.exports = extractPDF;