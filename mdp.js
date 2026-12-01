// le visiteur entre son mot de passe:
let mdp = prompt("Veuillez saisir votre mot de passe")

// si le mot de passe contient plus de 12 caracteres
if(mdp.length >= 12){
    alert("mot de passe valide")
}else{
    alert("mot de passe invalide")
}