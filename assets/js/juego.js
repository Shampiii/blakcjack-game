/**
 * 2C = Two of Clubs
 * 2D = Two of Diaminds
 * 2H = Two of Hearts
 * 2S = Two of Spades
 */

let deck = [];
const tipos = ['C', 'D', 'H', 'S']
const especiales = ['A', 'J', 'Q', 'K']

let puntosJugador = 0;
let puntosComputadora = 0;
const nombreUsuarioPers = prompt('¿Cómo te llamas?') || 'Jugador 1'

// Referencias del HTML
const btnPedir = document.querySelector('#btnPedir')
const btnDetener = document.querySelector('#btnDetener')
const btnNuevo = document.querySelector('#btnNuevo')
const nombreJugador = document.querySelector('#nombreJugador')

const textoResultado = document.querySelector('#textoResultado')
textoResultado.classList.add('textoResultado')

const divCartasJugador = document.querySelector('#jugador-cartas')
const divCartasComputadora = document.querySelector('#computadora-cartas')

const puntosHTML = document.querySelectorAll('small');

nombreJugador.innerText = nombreUsuarioPers + ' - '

// crear y barajear cartas
const crearDeck = () => {

    for (let i = 2; i <= 10; i++) {
        for (let tipo of tipos) {
            deck.push(i + tipo)
        }
    }

    for (let tipo of tipos) {
        for (let esp of especiales) {
            deck.push(esp + tipo)
        }
    }
    deck = _.shuffle(deck)
    return deck;
}

crearDeck()

// Esta funcion me permite tomar una carta
const pedirCarta = () => {

    if (deck.length === 0) {
        throw "No hay cartas en la baraja"
    }

    //tomar carta de la baraja, que la regrese y que deje de existir en la baraja
    const carta = deck.shift()
    return carta
}

// pedirCarta()
const valorCarta = (carta) => {

    // quitas el último carácter de la carta
    const valor = carta.substring(0, carta.length - 1);

    return (isNaN(valor)) ?
        (valor === 'A') ? 11 : 10
        : valor * 1;
}

const turnoComputadora = (puntosMinimos) => {

    do {

        const carta = pedirCarta()

        puntosComputadora = puntosComputadora + valorCarta(carta)
        puntosHTML[1].innerText = puntosComputadora;

        const imgCarta = document.createElement('img');
        imgCarta.src = `assets/cartas/${carta}.png`;
        imgCarta.classList.add('carta');

        divCartasComputadora.append(imgCarta)

        if (puntosMinimos > 21) {
            break
        }

    } while ((puntosComputadora < puntosMinimos) && (puntosMinimos <= 21))



    if (puntosComputadora === puntosMinimos) {
        textoResultado.textContent = 'Fue un empate :('
    } else if (puntosMinimos > 21) {
        textoResultado.textContent = 'La computadora gana :p'
    } else if (puntosComputadora > 21) {
        textoResultado.textContent = 'Has ganado!'

    } else if (puntosComputadora <= 21 && puntosComputadora > puntosMinimos) {
        textoResultado.textContent = 'La computadora gana :p'

    }

}

// eventos
btnPedir.addEventListener('click', () => {

    const carta = pedirCarta()

    puntosJugador = puntosJugador + valorCarta(carta)
    puntosHTML[0].innerText = puntosJugador;

    const imgCarta = document.createElement('img');
    imgCarta.src = `assets/cartas/${carta}.png`;
    imgCarta.classList.add('carta');

    divCartasJugador.append(imgCarta)

    if (puntosJugador > 21) {
        // console.warn('lo siento, perdiste')
        textoResultado.textContent = 'Te has pasado! has perdido :p'
        btnPedir.disabled = true
        btnDetener.disabled = true

        turnoComputadora(puntosJugador)
    } else if (puntosJugador === 21) {
        textoResultado.textContent = '21! Has ganado!'
        btnPedir.disabled = true
        btnDetener.disabled = true

    }

})

btnDetener.addEventListener('click', () => {

    btnPedir.disabled = true
    btnDetener.disabled = true

    turnoComputadora(puntosJugador)

})

btnNuevo.addEventListener('click', () => {

    deck = []
    crearDeck()

    puntosJugador = 0;
    puntosComputadora = 0;

    puntosHTML[0].innerText = 0;
    puntosHTML[1].innerText = 0;

    divCartasJugador.innerHTML = ''
    divCartasComputadora.innerHTML = ''

    btnPedir.disabled = false
    btnDetener.disabled = false

    textoResultado.textContent = ''

})

