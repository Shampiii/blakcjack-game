/**
 * 2C = Two of Clubs
 * 2D = Two of Diaminds
 * 2H = Two of Hearts
 * 2S = Two of Spades
 */

let deck = [];
const tipos = ['C', 'D', 'H', 'S']
const especiales = ['A', 'J', 'Q', 'K']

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
    console.log(deck)
    return deck;
}

crearDeck()

// Esta funcion me permite tomar una carta
const pedirCarta = () => {

    if (deck.length === 0) {
        throw "No hay cartas en la baraja"
    }

    //tomar carta de la baraja y que la regrese y que deje de existir en la baraja
    const carta = deck.pop()
    console.log(carta)
    console.log(deck)
    return carta
}

// pedirCarta()

const valorCarta = (carta) => {

    const valor = carta.substring(0, carta.length - 1);

    if (isNaN(valor)) {
        console.log('No es un numero')
    } else {
        console.log('Es un numero')
        puntos = valor
    }
}

valorCarta('KD');