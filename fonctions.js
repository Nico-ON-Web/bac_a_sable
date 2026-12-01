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