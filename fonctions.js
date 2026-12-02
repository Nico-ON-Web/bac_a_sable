// Role :aditionner deux nombre
// Parametres : n1 n2 deux neombre
// retour : le resultat de l'addition

function addition(n1,n2){
    return n1+ n2
}

// Imaginer une fonction qui fait la somme d'un tableau de nombre 

//role : aditionne tous les nombres d'un tableau
//parametres : tableauNombres un tabmeau de nombres 
//retour : les somme des nombres

function somme(tableauNombres){
    // je vais stoker la somme dans une variable
    let somme =0
    // je parcours mon tableau de nombre 
    tableauNombres.forEach(nombre => {
        somme = somme + nombre
    })

    return somme
}

// Role : affiche dans le document (ma page web)
// parametre: le texte a afficher
// retour : rien
function afficheDansBody(texte){
    document.querySelector("body").innerHTML += texte
}


// une autre facon de faire de la documentation de fonction : la jsdoc

/**
 * cette fonction dit bonjour a quelqu'un en console
 * @param {String} prenom , le prenom de la personne 
 * @returns {} rien
 */
function bonjour(prenom){
    console.log(`Bonjour ${prenom}`)
}

bonjour("Fayçal")
bonjour("a tous")



// Role : affiche a quelq'un dans le document 
// parametre : nom, prenom, le nome et prenom de la personne a saluer
// retour : rien

function BonjourDoc(prenom, nom){
    afficheDansBody(`Bonjour ${prenom} ${nom}`)
}


// Exercice 6 : faire la moyenne
// Role : Fait la moyenne d'un tableau de note passé en parametre
// parametres : notes, le tableau de notes
// retour : la moyenne calculée

function moyenne(notes){
    let somme = 0
    notes.forEach(note=>{
        somme = somme + note
    })

    let moyenne = somme / notes.length

    return moyenne
}



let moyenneDeSacha = moyenne([18,15,12])
console.log(`La moyenne de Sacha est de : ${moyenneDeSacha} /20`)

// Exercice 7 : trouver le plus petit nombre d'un tableau de nombre

// plusieurs solutions proposées par vos camarades : 

// en prenant les chiffre un par un , 
// si le chiffre est plus petit que celui que j'ai stocké alors je le remplace, 
// sinon je passe au suivant

function golemDeCuivre(nombres){
    // je prend le premier nombre de la liste comme minimum au début
    let minimum =nombres[0]
    nombres.forEach(nombre=>{
        if(nombre < minimum){
            minimum = nombre
        }
    })
    return minimum

}


// Trier le tableau pour faire apparaitre le minimum au debut
function minimum(chiffres){
   let tableauTrie = chiffres.sort((a, b) => a - b);
   return tableauTrie[0]
}

console.log(minimum([42,1,5]))

// Autre solution utiliser la mathode Math.min()
// La doc MDN nous montre comment l'utiliser avec les tableaux 
function mathmin(nombres){
    return Math.min(...nombres)
}









