const formRespostas = document.getElementById("perguntas_quiz");
const resultado = document.getElementById("resultado");
const introducao = document.getElementById("introducao");
const tabela = document.getElementById("tabela_pontuacao");
const feedback = document.getElementById("feedback");

const gabarito = {
    pergunta1: "HTML",
    pergunta2: "domínio",
    pergunta4: "1991",
    pergunta5: ["JavaScript", "Java"],
    pergunta7: "type",
    pergunta8: "Java"
};

formRespostas.addEventListener("submit", function(event) {
    event.preventDefault();

    const respostas = new FormData(formRespostas);

    const resposta1 = respostas.get("pergunta1");
    const resposta2 = respostas.get("pergunta2").toLowerCase();
    const resposta3 = respostas.get("pergunta3");
    const resposta4 = respostas.get("pergunta4");
    const resposta5 = respostas.getAll("pergunta5");
    const resposta6 = respostas.get("pergunta6");
    const resposta7 = respostas.get("pergunta7");
    const resposta8 = respostas.get("pergunta8");
    
    alert("Respostas Enviadas!");

    let acertos = 0;
    const totalPerguntas = 8;

    if(resposta1 === gabarito.pergunta1){
        acertos++;
    }

    if(resposta2 === gabarito.pergunta2 || resposta2 === "dominio") {
        acertos++;
    }

    function validarSenhaForte(senha){

        let temMaiuscula = false;
        let temMinuscula = false;
        let temNumero = false
        let temEspecial = false;

        for(const caractere of senha) {
            if(caractere >= 'A' && caractere <= 'Z') temMaiuscula = true;
            else if(caractere >= 'a' && caractere <= 'z') temMinuscula = true;
            else if(caractere >= '0' && caractere <= '9') temNumero = true;
            else temEspecial = true;
        }

        return(
            senha.length >=8 && 
            temMaiuscula && 
            temMinuscula && 
            temNumero && 
            temEspecial
        );
    }

    if(validarSenhaForte(resposta3)) {
        acertos++;
    }    

    if(resposta4 === gabarito.pergunta4) {
        acertos++;
    }

    function validarCheckbox(arr){
        const respCerta = gabarito.pergunta5;

        if(arr.length !== respCerta.length) return false;
        else {
            for(let i = 0; i < arr.length; i++){
                if(arr[i] !== respCerta[i]) return false;
            }
            return true;
        }
    }

    if(validarCheckbox(resposta5)) {
        acertos++;
    }

    function validarArquivo(file){
        if(!file || file.name === "") return false;
        
        if(!file.name.toLowerCase().endsWith(".html")) return false;

        return true;
    }

    if(validarArquivo(resposta6)) {
        acertos++;
    }

    if(resposta7 === gabarito.pergunta7) {
        acertos++;
    }

    if(resposta8 === gabarito.pergunta8) {
        acertos++;
    }

    resultado.textContent = `Você acertou ${acertos} das ${totalPerguntas} perguntas totais!`;

    formRespostas.style.display = "none";
    introducao.style.display = "none";

    resultado.style.display = "flex";
    tabela.style.display = "block";
    feedback.style.display = "block";
});

