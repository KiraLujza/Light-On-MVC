import Controller from "./controller/lightOnController.js";
import Modell from "./modell/lightOnModell.js";
import Elemek from "./view/Elemek.js";

const pElem = document.querySelector(".article");
const modell = new Modell()

new Controller(pElem, modell);