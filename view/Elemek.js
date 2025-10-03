import Elem from "./Elem.js";
export default class Elemek{

    #lista = []
    #pElem

    constructor(pElem, lista){
        this.#lista = lista;
           console.log(this.#lista)
        this.#pElem = pElem;
        this.megjelenit();
    }

    

    

    megjelenit(){
        
        for(let index = 0; index < this.#lista.length; index++){
            const elem = new Elem(this.#pElem, index, this.#lista[index]);
        }
    }
    
}