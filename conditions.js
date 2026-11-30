// imaginons une variable qui contient le fait que mon utilisateur est connecté
let userIsConnected = false // connecté 

// si l'utilisateur est connecté :
if(userIsConnected === true) {
    // j'executerai un bout de code : je lui donne acces au site
    console.log("tu as acces au site")
}else{
    // Sinon : je lui demande son identifiant mdp
    console.log("connecte toi")
}




let taille = 172
// si tu mesure plus que 120 cm alors tu peux rentrer dans cette attraction

if(taille >= 120){
    console.log("tu peux monter dans le manège")
}else{
    console.log("mange de la soupe")
}



let meteo = "soleil"

if (meteo === "neige"){
    console.log("Met des bottes")
}
else if (meteo === "pluie"){
    console.log("N'oublie pas ton parapluie")
}
else if (meteo === "soleil"){
    console.log("Prend une casquette")
}
else {console.log("Je n'ai pas compris")}




