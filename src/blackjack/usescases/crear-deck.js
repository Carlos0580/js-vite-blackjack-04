import _ from "underscore";
// import crearDeck,{ miNombre } from './usecases/crear-deck';
//import { crearDeck as crearNuevoDeck } from './usecasses/crear-deck';
// import { crearDeck } from './usescase/crear-deck';


/**
 * Esta funcion crea un nuevo deck
 * @param {Array<String>} tiposDeCartas Ejemplo: ['C','D','H','S'];
 * @param {Array<String>} tiposEspeciales Ejemplo: ['A','J','Q','K'];
 * @returns {array} Retorna un nuevo deck
 */ 
export const crearDeck = ( tiposDeCartas, tiposEspeciales ) => {

    if ( !tiposDeCartas || tiposDeCartas === 0 ) 
        throw new Error( 'tiposDeCarta es obligatorio' );

    if ( !tiposEspeciales || tiposEspeciales === 0 ) 
        throw new Error( 'tiposEspeciales es obligatorio' );


    let deck = [];

    for( let i = 2; i <= 10; i++ ) {
        for( let tipo of tiposDeCartas ) {
            deck.push( i + tipo);
        }
    }

    for( let tipo of tiposDeCartas ) {
        for( let esp of tiposEspeciales ) {
            deck.push( esp + tipo);
        }
    }
    // console.log( deck );
    deck = _.shuffle( deck );
    return deck;
}


// export default crearDeck;