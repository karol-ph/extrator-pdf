// =============================
// MOSTRAR DATA
// =============================

function mostrarData() {

    const data = new Date();

    const el =
        document.getElementById("dataAtual");

    if (el) {

        el.innerText =
            data.toLocaleDateString();

    }

}

mostrarData();


// =============================
// TROCAR LOGO + CORES
// =============================

document
    .getElementById("logoInput")
    .addEventListener("change", carregarLogo);

function carregarLogo(event) {

    const file =
        event.target.files[0];

    if (!file) return;

    const reader =
        new FileReader();

    reader.onload = function (e) {

        const logo =
            document.getElementById("logoPreview");

        logo.src =
            e.target.result;

        extrairCor(e.target.result);

    };

    reader.readAsDataURL(file);

}


// =============================
// EXTRAIR COR DA LOGO
// =============================

function extrairCor(src) {

    const img =
        new Image();

    img.src = src;

    img.onload = function () {

        const canvas =
            document.createElement("canvas");

        const ctx =
            canvas.getContext("2d");

        canvas.width =
            img.width;

        canvas.height =
            img.height;

        ctx.drawImage(img, 0, 0);

        const dados =
            ctx.getImageData(
                0,
                0,
                canvas.width,
                canvas.height
            ).data;

        let r = 0;
        let g = 0;
        let b = 0;

        let total = 0;

        for (let i = 0; i < dados.length; i += 40) {

            r += dados[i];
            g += dados[i + 1];
            b += dados[i + 2];

            total++;

        }

        r = Math.floor(r / total);
        g = Math.floor(g / total);
        b = Math.floor(b / total);

        const cor =
            `rgb(${r},${g},${b})`;

        document.documentElement
            .style
            .setProperty(
                "--cor-principal",
                cor
            );

    };

}


// =============================
// ENVIAR PDF
// =============================

async function enviarPDF() {

    const fileInput =
        document.getElementById("fileInput");

    const file =
        fileInput.files[0];

    if (!file) {

        alert("Selecione um PDF");

        return;

    }

    const formData =
        new FormData();

    formData.append("pdf", file);

    try {

        const response =
            await fetch("/upload", {

                method: "POST",
                body: formData

            });

        const dados =
            await response.json();

        montarTabela(dados);

    }

    catch (erro) {

        console.error(erro);

        alert("Erro ao enviar PDF");

    }

}


// =============================
// MONTAR TABELA EM 2 COLUNAS
// =============================

function montarTabela(lista) {

    const container =
        document.getElementById("tabela");

    container.innerHTML = "";

    if (!lista || lista.length === 0) {

        container.innerHTML =
            "<div class='msg'>Nenhum dado encontrado</div>";

        return;

    }

    const metade =
        Math.ceil(lista.length / 2);

    const esquerda =
        lista.slice(0, metade);

    const direita =
        lista.slice(metade);

    const tabela =
        document.createElement("table");

    tabela.className = "tabela";

    tabela.innerHTML = `

        <thead>

            <tr>

                <th>Código</th>
                <th>Produto</th>

                <th>Código</th>
                <th>Produto</th>

            </tr>

        </thead>

        <tbody></tbody>

    `;

    const tbody =
        tabela.querySelector("tbody");

    for (let i = 0; i < metade; i++) {

        const esq = esquerda[i];
        const dir = direita[i];

        const tr =
            document.createElement("tr");

        tr.innerHTML = `

            <td>${esq ? esq.codigo : ""}</td>
            <td>${esq ? esq.nome : ""}</td>

            <td>${dir ? dir.codigo : ""}</td>
            <td>${dir ? dir.nome : ""}</td>

        `;

        tbody.appendChild(tr);

    }

    container.appendChild(tabela);

}