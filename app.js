// ceci est un commmentaire

/* affiche en console
quelque chose */
console.log("Hello world")

/* Les variables : une boite dans la quelle
on range des données */

// déclarer une variable:
// type nombre : (number)
let pv=142
pv = 150
console.log(pv)

// constante : boite dans laquelle on range 
// une valeur qui ne change pas
const c = 300000
// avec des nombre je peux faire des maths !
// + - * / 
// ceci fait un arrondi
Math.round(1.4586)
// pour les nombres décimaux on utilise le . décimal

// type string (texte)
let prenom = "Nicolas"
console.log(prenom)

// Concaténation : mettre bout a bout 2 chaines de caracteres
let phrase = 'Hello ' + prenom
console.log(phrase)
// interpolation
let interpol = `Bonjour ${prenom}`
// la longueur d'une chaine de caractere :
"hélicoptere".length

// on peut acceder au lettres d'une chaine en donnant sa position : 

"hélico"[0]     // le code sort 'h' 

// Le booléen (boolean, bool) : true / false
let vrai = true 

// type unedfined 
let mavariable
console.log(mavariable)

// liste / tableaux (array)
let liste = ["salade verte", "poulet", "pomme de terre"]
let listeDeNombre = [2,4,6,8]
let mood = ["😊","😒","😐"]