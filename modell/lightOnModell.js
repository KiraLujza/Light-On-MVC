export default class Modell{


#lista = ["orange","orange","orange","orange","orange","orange","orange","orange","orange"]
#allapot

    constructor(){
 
 

    }

    getLista(){
        return this.#lista;
    }

    setAllapot(index){
          if (this.#lista[index] === "black") {
                this.#lista[index] = "orange";
            } else {
                this.#lista[index] = "black";
            }

            this.nyert();
    }

    nyert() {
   
    const mindenBlack = this.#lista.every(szín => szín === "black");
    if (mindenBlack) {
        alert("Nyertél!");
        return true;
    }
    return false;
}
}