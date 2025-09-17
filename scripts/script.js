class Sheet {
    constructor (name,player,classe,origin){
        this.name = name;
        this.player = player;
        this.classe = classe;
        this.origin = origin;

    }
}

const sheets = [
    new Sheet("Joao","guilherme","guerreiro","guarda"),
    new Sheet("José","guilherme","mago","artista"),
    new Sheet("Jotaro","guilherme","ladino","criminoso") ];

const name = document.querySelector('#name');
const player = document.querySelector('#player');
const classe = document.querySelector('#class');
const origin = document.querySelector('#origin');

const id = window.location.href.split("http://localhost/sheets/")[1];

name.text

console.log(id)

name.innerHTML = id;