// DomContentLoaded
document.addEventListener("DOMContentLoaded", function () {

    const operators = ["+", "-", "*", "/"];

    // Récuperation des boutons par leur class => []
    const characters = document.querySelectorAll(".characters");
    // Récuperer la div results par son ID => afficher le resultat et/ou stocker le calcul
    const results = document.querySelector('#results');

    // Récuperer la div DELETE par son ID
    const deleteB = document.querySelector('#delete');
    // Ajoute un écouteur d'évenement au click pour supprimer le dernier caratères du calcul
    deleteB.addEventListener("click", function () {
        // Quand on supprime le dernier caratere donc le bouton delete si j'ai plus que 1 caratere je met un 0 par default
        // Exemple si j'ai "2" et que j'appuis sur delete je dois avoir "0" et si j'ai "0" le bouton delete ne supprime pas
        if (results.innerText.length == 1) {
            results.innerText = "0"
        } else {
            results.innerText = results.innerText.slice(0, -1);
        }
    })

    // Récuperer la div C par son ID
    const reset = document.querySelector('#reset');
    // Ajoute un écouteur d'évenement au click pour remettre à zéro du calcul
    reset.addEventListener('click', function () {
        results.innerText = "0";
    })

    // Récuperer la div = par son ID
    const equal = document.querySelector('#equal');
    // Ajoute un écouteur d'évenement au click pour faire le calcul et mettre le résultat dans la div results
    equal.addEventListener('click', function () {
        results.innerText = eval(results.innerText);
    })

    // Parcourir le tableau des boutons
    for (let index = 0; index < characters.length; index++) {
        const element = characters[index];
        // Pour chaque bouton ajouter un ecouteur d'evenement au click
        // Des que l'on clique on prend la valeur du bouton cliqué 
        // que on ajoute au calcul sous forme de chaine de caracteres
        element.addEventListener('click', function () {
            addCharacter(element.innerText);
            // results.textContent += element.textContent;
        })
    }
    // characters.forEach(function(character){
    //     console.log(character);
    // })



    document.addEventListener('keydown', function (e) {
        if (e.key == "Backspace") {
            if (results.innerText.length == 1) {
                results.innerText = "0"
            } else {
                results.innerText = results.innerText.slice(0, -1);
            }
        } else if (e.key == "Delete") {
            results.innerText = "0"
        } else if (e.key == "Enter") {
            results.innerText = eval(results.innerText);
        } else {
            const allowCharacter = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "-", "*", "+", "/"];
            if (allowCharacter.includes(e.key)) {
                addCharacter(e.key);
            }
        }
    })

    function addCharacter(character) {

        // Pouvoir commencer le calcul avec un chiffre négatif
        if (results.innerText == "0" && character == "-") {
            results.innerText = "-";
            return
        }

        // On peut pas mettre un opérateurs si il y a pas de chiffres avant
        if (results.innerText == "0" && operators.includes(character)) {
            return;
        }


        // On peut mettre un . si il y a pas de chiffres avant
        // Quand on met un point ca remplace le 0 donc impossible de faire 0.5 par exemple
        if (results.innerText == "0" && character == ".") {
            results.innerText = results.innerText + character;
            return;
        }

        // On peut pas mettre plusieurs opérateur à la suite
        // Si mon tableau d'operateur inclus le dernier caractere ET
        // que mon tableau d'operateur inclus l'element sur lequel j'ai cliqué ALORS
        // je sors de ma fonction (en gros je ne fais rien)
        if (operators.includes(results.innerText.slice(-1)) && operators.includes(character)) {
            results.innerText = results.innerText.slice(0, -1) + character;
            return;
        }

        // On peut pas mettre plusieurs . a la suite
        if (results.innerText.slice(-1) == "." && character == ".") {
            return;
        }

        // Je peux pas mettre un opérateur après un point
        if (results.innerText.slice(-1) == "." && operators.includes(character)) {
            results.innerText = results.innerText.slice(0, -1) + character;
            return;
        }

        // Je peux pas mettre un point après un opérateur
        if (operators.includes(results.innerText.slice(-1)) && character == ".") {
            results.innerText = results.innerText.slice(0, -1) + character;
            return;
        }

        // Je peux pas mettre plusieurs point sur un meme nombre
        // 0 + 5.5 * 5 => ["0", "5.5", "5"]
        if (character == "." && results.innerText.split(/[\+\-\*\/]/).pop().includes(".")) {
            return;
        }

        // Quand results.innerText = 0 le charactere que l'on ajoute remplace 0 
        // exemple je ne veux plus de "02" => je veux "2"
        if (results.innerText == "0") {
            results.innerText = character;
        } else {
            results.innerText = results.innerText + character;
        }
    }
})