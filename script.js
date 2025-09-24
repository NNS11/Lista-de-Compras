let entrada = document.getElementById("entrada");
let lista = document.getElementById("lista");
let comprados = document.getElementById("comprados");
let faltando = document.getElementById("faltando");

document.getElementById("btnAdicionar").addEventListener("click", function() {
    if (entrada.value.trim() !== "") {
        let li = document.createElement("li");
        li.innerText = entrada.value;

        li.addEventListener("click", function() {
            li.classList.toggle("concluida");
            atualizarContagem();
        });

        let botaoRemover = document.createElement("span");
        botaoRemover.innerHTML = " ❌ ";
        botaoRemover.classList.add("btnRemover");

        botaoRemover.addEventListener("click", (event) => {
            event.stopPropagation();
            li.remove();
            atualizarContagem();
        });

        lista.appendChild(li);
        li.appendChild(botaoRemover);

        entrada.value = "";
        atualizarContagem();
    } else {
        alert("Digite um produto!");
    }
});

document.getElementById("btnLimpar").addEventListener("click", function() {
    while (lista.firstChild) {
        lista.removeChild(lista.firstChild);
    }
    atualizarContagem();
});

function atualizarContagem() {
    let itens = lista.querySelectorAll("li");
    let concluidos = lista.querySelectorAll(".concluida");
    comprados.innerText = concluidos.length;
    faltando.innerText = itens.length - concluidos.length;
}