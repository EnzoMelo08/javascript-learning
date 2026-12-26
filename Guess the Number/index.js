
let computerNumber
let userNumbers = []

function newGame() {
    window.location.reload()
}

function init() {
    computerNumber = Math.floor(Math.random() * 100 + 1)
    console.log(computerNumber)
}

function compareNumbers() {
    const userNumber = Number(document.getElementById('inputBox').value)

    userNumbers.push(' ' + userNumber)

    document.getElementById('guesses').innerHTML = userNumbers
    document.getElementById('attempts').innerHTML = userNumbers.length

    if (userNumbers.length <= 10) {
        if (userNumber > computerNumber) {
            document.getElementById('textOutput').innerHTML = 'Seu número está muito alto'
            document.getElementById('inputBox').value = ''

        } else if (userNumber < computerNumber) {
            document.getElementById('textOutput').innerHTML = 'Seu número está muito baixo'
            document.getElementById('inputBox').value = ''

        } else {
            document.getElementById('textOutput').innerHTML = 'Parabéns! Você acertou o número!'
            document.getElementById('inputBox').setAttribute('Readonly', 'Readonly')
        }

    } else {
        document.getElementById('textOutput').innerHTML = 'Você perdeu! O número secreto era: ' + computerNumber
        document.getElementById('inputBox').setAttribute('Readonly', 'Readonly')
    }
}
