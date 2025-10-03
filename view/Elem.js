import Modell from "../modell/lightOnModell.js";
export default class Elem{

#pElem
#index
#adat

    constructor(pElem, index, adat){
        this.#pElem = pElem;
        this.#index = index;
        this.#adat = adat;
        this.megjelenit();
        this.esemenykezelo();
    }

    megjelenit(){

        let html = `<div class="lampa" style="background-color: ${this.#adat};"> </div>`;
        this.#pElem.insertAdjacentHTML("beforeend", html);

    }

    esemenykezelo(){

        this.elem = document.querySelector(".lampa:last-child");
        this.elem.addEventListener("click", () => {
            const e = new CustomEvent("katt", { detail: this.#index});
            window.dispatchEvent(e);
        });
    }
}