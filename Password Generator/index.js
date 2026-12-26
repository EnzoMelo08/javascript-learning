const lengthValue = document.getElementById('lengthValue')
const passwordLength = document.getElementById('passwordLength')

const uppercase = document.getElementById('uppercase')
const lowercase = document.getElementById('lowercase')
const numbers = document.getElementById('numbers')
const symbols = document.getElementById('symbols')

const generateButton = document.getElementById('generateButton')
const password = document.getElementById('password')
const copyButton = document.getElementById('copyButton')

const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz'
const numberChars = '0123456789'
const symbolChars = '!@#$%&*'

passwordLength.addEventListener('input', function() {
    lengthValue.textContent = passwordLength.value
})

function getAvailableChars() {
    let availableChars = ''

    if (uppercase.checked) {
        availableChars += uppercaseChars
    }

    if (lowercase.checked) {
        availableChars += lowercaseChars
    }

    if (numbers.checked) {
        availableChars += numberChars
    }

    if (symbols.checked) {
        availableChars += symbolChars
    }

    return availableChars
}

function getRandomIndex(max) {
    const randomNumber = new Uint32Array(1)
    const limit = Math.floor(4294967296 / max) * max

    do {
        crypto.getRandomValues(randomNumber)
    } while (randomNumber[0] >= limit)

    return randomNumber[0] % max
}

function generatePassword() {
    const availableChars = getAvailableChars()
    const length = Number(passwordLength.value)

    let generatedPassword = ''

    if (!availableChars) {
        password.value = ''
        alert('Selecione pelo menos um tipo de caractere.')
        return
    }

    for (let i = 0; i < length; i++) {
        const randomIndex = getRandomIndex(availableChars.length)

        generatedPassword += availableChars[randomIndex]
    }

    password.value = generatedPassword
}

async function copyPassword() {
    if (!password.value) {
        alert('Gere uma senha primeiro.')
        return
    }

    try {
        await navigator.clipboard.writeText(password.value)
        alert('Senha copiada com sucesso!')
    } catch (error) {
        alert('Não foi possível copiar a senha.')
    }
}

generateButton.addEventListener('click', generatePassword)
copyButton.addEventListener('click', copyPassword)