//1. le programme pose des questions
//2. le joueur répond aux questions
//3. le programme signale au joueur si il s'est trompé ou si il a répondu juste
//4. son score évolue
//5.le score du joueur est affiché avec des félicitations

// Je crée une question
let question1 = "quel est la capitale de la France";

// je crée une variable appelé reponse pour que le joueur réponde à ma question
let reponse1 = prompt(question1)

//si réponse à la question est juste, la validée
//si la réponse est fausse, alors affiche invalidé

if (reponse1 === "Paris") {
    alert("Reponse valide");
}else{
    alert("Reponse invalide");
}


// Poser une autre question :
// Quelle est la couleur du terrain de foot
// vert
let question2 = "quelle est la couleur du terrain de foot";

if (reponse2 === "Vert") {
    alert("Reponse valide");
}else{
    alert("Reponse invalide");
}



// quel instrument de musique tu préfère
// Ocarina
let question3 = "quel instrument de musique";

if (reponse3 = "Ocarina") {
  alert("Reponse valide");
}else{
    alert("Reponse invalide");
}   









for(let i=0; i<= mood.length-1; i++){
    // a chaque etape j'affiche l'element de mon tableau qui est a la position i
    console.log(mood[i])
}
