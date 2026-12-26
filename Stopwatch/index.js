let minutos = 0
let segundos = 0
let milissegundos = 0

let intervalo = null

const startButton = document.getElementById('startButton')
const pauseButton = document.getElementById('pauseButton')
const resetButton = document.getElementById('resetButton')

const minutesDisplay = document.getElementById('minutes')
const secondsDisplay = document.getElementById('seconds')
const millisecondsDisplay = document.getElementById('milliseconds')
const statusDisplay = document.getElementById('status')

function atualizarDisplay() {
    minutesDisplay.innerText = String(minutos).padStart(2, '0')
    secondsDisplay.innerText = String(segundos).padStart(2, '0')
    millisecondsDisplay.innerText = String(milissegundos).padStart(2, '0')
}

function atualizarStatus(texto) {
    statusDisplay.innerText = texto
}

function contarTempo() {
    milissegundos++

    if (milissegundos >= 100) {
        milissegundos = 0
        segundos++
    }

    if (segundos >= 60) {
        segundos = 0
        minutos++
    }

    atualizarDisplay()
}

function iniciar() {
    if (intervalo !== null) {
        return
    }

    intervalo = setInterval(contarTempo, 10)
    atualizarStatus('Cronômetro em andamento')
}

function pausar() {
    clearInterval(intervalo)
    intervalo = null

    atualizarStatus('Cronômetro pausado')
}

function zerar() {
    clearInterval(intervalo)
    intervalo = null

    minutos = 0
    segundos = 0
    milissegundos = 0

    atualizarDisplay()
    atualizarStatus('Pronto para iniciar')
}

startButton.addEventListener('click', iniciar)
pauseButton.addEventListener('click', pausar)
resetButton.addEventListener('click', zerar)

atualizarDisplay()