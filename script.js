const KeyApi = "076ea1017b5a10f1a2906673ba8ca263"
const cidade = document.getElementById("cidade");
const imgIcon = document.getElementById("img-icon");

function pesquisarCidade(){

    const pesquisa = document.getElementById("cidade").value
    console.log(pesquisa)
    DadosApi(pesquisa)

}

async function DadosApi(pesquisa) {

    let dados = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${pesquisa}&appid=${KeyApi}&lang=pt_br&units=metric`).then(res => res.json())
    console.log(dados)
    trocaDados(dados)

}

function trocaDados(dados){

    document.getElementById("nome-cidade").textContent = "Cidade: " + dados.name
    document.getElementById("temperatura").textContent = "Temperatura: " + Math.floor(dados.main.temp) + " °C"
    document.getElementById("umidade").textContent = "Umidade do ar: " + dados.main.humidity + " %"
    document.getElementById("previsao").textContent = dados.weather[0].description
    document.getElementById("vento").textContent =  "Velocidade do Vento: " + Math.floor(dados.wind.speed) + " km/h" 
    document.getElementById("img-icon").src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}.png`

}

imgIcon.addEventListener("click", () => {
    cidade.focus();
});



