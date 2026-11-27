
/* =========================================================
   CARROSSEL DO RANKING DE ARQUEIROS
   ========================================================= */

const carrosselRanking = document.querySelector(
    ".lista-arqueiros-ranking"
);

const botaoAnterior = document.querySelector(
    ".botao-ranking-anterior"
);

const botaoProximo = document.querySelector(
    ".botao-ranking-proximo"
);


/* Distância aproximada de um card por clique */

function calcularDistanciaRolagem() {

    const primeiroCard = carrosselRanking.querySelector(
        ".cartao-arqueiro-ranking"
    );

    if (!primeiroCard) {
        return 250;
    }

    const larguraCard = primeiroCard.offsetWidth;

    const espacamento = 14;

    return larguraCard + espacamento;
}


/* Avança o ranking */

botaoProximo.addEventListener("click", function () {

    carrosselRanking.scrollBy({
        left: calcularDistanciaRolagem(),
        behavior: "smooth"
    });

});


/* Retorna no ranking */

botaoAnterior.addEventListener("click", function () {

    carrosselRanking.scrollBy({
        left: -calcularDistanciaRolagem(),
        behavior: "smooth"
    });

});
