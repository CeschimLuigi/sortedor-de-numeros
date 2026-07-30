
const form = document.querySelector("form");
const contentForm = document.querySelector('.content-form')
const displayResult = document.querySelector('.display-result')
const carousel = document.querySelector('.carousel')
const botaoNovamente = document.querySelector('.button-again');
const counter = document.querySelector('.result-counter');

let count = 1;




form.addEventListener('submit', (e) => {
    e.preventDefault();

    const dados = new FormData(form);

    const quantidade = Number(dados.get('quantidade'));
    const min = Number(dados.get('minimo'));
    const max = Number(dados.get('maximo'));
    const naoRepetir = dados.get('nao_repetir');


    
    if(naoRepetir && quantidade > (max - min + 1 )){
        alert("Não dá pra gerar tantos números únicos nesse intervalo.");
        return [];
    }


    criarCards(quantidade,min,max,naoRepetir);
    renderizarCards();
    mostrarResultado()

   

    

})

botaoNovamente.addEventListener('click', () => {
    resetCards();
    renderizarForm();
    count++
});


function resultList(n , min , max, naoRepetir){

    return naoRepetir ? naoPodeRepetirNumeros(n,min,max) : podeRepetirNumeros(n,min,max);
   
}

function podeRepetirNumeros(n, min, max){
    const result = [];
    console.log("pode repetir tranquilo")
    while(result.length < n) result.push(randomInt(min,max));
    
    return result;
}


function naoPodeRepetirNumeros(n,min,max){
    console.log("o nao pode repetir")
    const numeros = new Set();
    while(numeros.size < n) numeros.add(randomInt(min,max))

    return [...numeros]
}

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function criarCards(quantidade,min,max,naoRepetir){
    const result = resultList(quantidade,min,max,naoRepetir)
    
    for(let i = 0; i < result.length; i++){
        const animationNumber = document.createElement('div')
        animationNumber.classList.add('animation-number')

        const span = document.createElement('span')
        span.textContent = result[i];
        
        animationNumber.appendChild(span)
        carousel.appendChild(animationNumber)

    }
}

function renderizarCards(){
     contentForm.classList.add('hidden')
    displayResult.classList.remove('hidden')
}
function renderizarForm(){
    displayResult.classList.add('hidden')
    contentForm.classList.remove('hidden')
}

function resetCards(){
    carousel.innerHTML = '';
}

function mostrarResultado() {
    counter.textContent = `${count}º resultado`;  // desenha a partir do estado
}


