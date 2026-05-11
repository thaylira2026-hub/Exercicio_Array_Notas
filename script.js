let notas = [];

const inputNota = document.getElementById("inputNota");
const btn = document.getElementById("btnAdicionar");

btn.addEventListener("click", function() {
    let valor = parseFloat(inputNota.value);

    if (isNaN(valor) || valor < 0 || valor > 10) {
        alert("Ei! Digite uma nota válida entre 0 e 10.");
        return;
    }

    notas.push(valor);
    inputNota.value = ""; 
    
    atualizarTudo();
});

function atualizarTudo() {
    
    document.getElementById("listaNotas").innerText = notas.join(", ");

    let soma = 0;
    notas.forEach(n => soma += n);
    let mediaFinal = (soma / notas.length).toFixed(1);
    document.getElementById("media").innerText = mediaFinal;


    let aprovados = notas.filter(n => n >= 6);
    let reprovados = notas.filter(n => n < 6);

    document.getElementById("aprovados").innerText = aprovados.length;
    document.getElementById("reprovados").innerText = reprovados.length;

    
    let arredondadas = notas.map(n => Math.ceil(n));
    document.getElementById("notasArredondadas").innerText = arredondadas.join(", ");
}