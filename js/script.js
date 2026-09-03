function carregar() {
    const msg = document.getElementById("msg");
    const imagem = document.getElementById("imagem");

    const data = new Date();

    const hora = data.getHours();
    const minutos = data
        .getMinutes()
        .toString()
        .padStart(2, "0");

    let nomeImagem;
    let periodo;
    let corFundo;

    if (hora < 5) {
        nomeImagem = "madrugada.png";
        periodo = "madrugada";
        corFundo = "#24272c";
    } else if (hora < 12) {
        nomeImagem = "manha.png";
        periodo = "manhã";
        corFundo = "#98a4a8";
    } else if (hora < 17) {
        nomeImagem = "dia.png";
        periodo = "dia";
        corFundo = "#3374c9";
    } else if (hora < 19) {
        nomeImagem = "tarde.png";
        periodo = "tarde";
        corFundo = "#a57536";
    } else if (hora < 21) {
        nomeImagem = "noite.png";
        periodo = "noite";
        corFundo = "#1d1a16";
    } else {
        nomeImagem = "lua.png";
        periodo = "noite";
        corFundo = "#121415";
    }

    msg.textContent = `Agora são ${hora}:${minutos}. Boa ${periodo}!`;
    imagem.src = `./images/${nomeImagem}`;
    imagem.alt = `Imagem representando o período da ${periodo}`;
    document.body.style.backgroundColor = corFundo;
}

const ano = document.getElementById("ano");
ano.textContent = new Date().getFullYear();

carregar();
setInterval(carregar, 60000);