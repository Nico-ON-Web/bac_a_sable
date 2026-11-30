// Exercice 1 :
// 5 + 2  donne 7
// 5 + "2" donne 52
// 5 * 2 donne 10
// 5* "2" donne 10 aussi ...

// Exercice 2 : incrementer
let i=0
i=i+1
i=i+1
i=i+1
i=i+1
i=i+1
console.log(i) // on attend 5
// non ce n'est pas pratique surtout si on doit réptéter l'opération 1 million de fois 

let prenom = "Nico"
let nom = "LeRobot"

let nomComplet = prenom+ " " + nom
console.log(nomComplet) 


//exercice5 :
let phrase = "une phrase de votre choix" 
console.log(phrase.length)

// exercice 6 
let mot = "Bonjour";
console.log(mot[0]);

//exercice 7
let couleur = ["rouge", "jaune" , "bleu", "vert", "orange", "rose"]
let phrasecouleur = `dans le tableau il y a ${couleur.length} couleurs`
let phraseposition = `La couleur à la position 2 est : ${couleur[2]}`
console.log(couleur.length)
console.log(phrasecouleur)
console.log(phraseposition)

// exemple : 

let leprenom = "Vincent"

let texte = `Bonjour ${leprenom} , je te propose un petit exercice de js; bla bla est tu d'accord ${leprenom} de travailler avec moi`

console.log(texte)
alert(texte)