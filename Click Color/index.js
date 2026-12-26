
const colors = [
    { nome: 'Vermelho', codigo: '#ff0000' },
    { nome: 'Azul', codigo: '#0000ff' },
    { nome: 'Amarelo', codigo: '#ffff00' },
    { nome: 'Roxo', codigo: '#800080' },
    { nome: 'Verde', codigo: '#008000' },
    { nome: 'Rosa', codigo: '#ffc0cb' },
    { nome: 'Ciano', codigo: '#00ffff' },
    { nome: 'Laranja', codigo: '#ffa500' }
]

const btn = document.getElementById('btn')
const color = document.querySelector('.color')

btn.addEventListener('click', function() {
    const randomColor = getRandomColor()

    document.body.style.background = colors[randomColor].codigo
    color.textContent = colors[randomColor].nome
})

function getRandomColor() {
    return Math.floor(Math.random() * colors.length)
}
