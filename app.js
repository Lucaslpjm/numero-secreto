
let ListaNumerosSorteados= [];
let NumeroMaximo=100;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas=1;


function exibirTextoNaTela(tag,texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function mensagemInicial(){
exibirTextoNaTela('h1','Jogo do Número Secreto!');
exibirTextoNaTela('p','Escolha um nùmero entre 1 e ' + NumeroMaximo);
}


function verificarChute() {
    let chute = document.querySelector('input').value;
        if (chute == numeroSecreto){
            exibirTextoNaTela('h1','Voce acertou!!');
            let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
            exibirTextoNaTela('p','Voce descobriu o numero Secreto com ' + tentativas + ' ' + palavraTentativa);
            document.getElementById('reiniciar').removeAttribute('disabled');
            }
            else{
            if (chute < numeroSecreto){
                 exibirTextoNaTela('p','O numero é maior que ' + chute);
            } else {
                exibirTextoNaTela('p','O numero é menor que ' + chute);
            }
            tentativas++;
            limparCampo();
        }

}

function gerarNumeroAleatorio() {
    let NumeroEscolhido = parseInt(Math.random() * NumeroMaximo + 1);
    let QuantidadeGerados=ListaNumerosSorteados.length;

    if (QuantidadeGerados==NumeroMaximo){
        let ListaNumerosSorteados=[];
    }
    if (ListaNumerosSorteados.includes(NumeroEscolhido)){
        return gerarNumeroAleatorio();
    } else {
        ListaNumerosSorteados.push(NumeroEscolhido);
        return NumeroEscolhido;
    }
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value='';
}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    tentativas=1;
    limparCampo();
    mensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true);
}

mensagemInicial()