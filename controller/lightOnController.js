import Elemek from "../view/Elemek.js";
import Modell from "../modell/lightOnModell.js";
export default class Controller{

#lista
#pElem
#modell

    constructor(pElem, modell){
        console.log(pElem)
        this.#pElem = pElem;
        this.#modell = modell;
        this.#lista = this.#modell.getLista();
        console.log(this.#lista)
        this.view = new Elemek(this.#pElem, this.#lista)
        this.esemenykezelo();
    }

    esemenykezelo (){
        window.addEventListener("katt", (event) => {
            
            this.#modell.setAllapot(event.detail);
            this.#lista = this.#modell.getLista();
            this.#pElem.innerHTML = "";
           new Elemek(this.#pElem, this.#lista)
        })
    }

}

