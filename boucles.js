// Afficher en console les nombres de 1 a 1000
for(let i=1; i<=1000;i++){
     console.log(i)
}
   

// je veux afficher en console 10 fois le mot "chat"
for(let i=1; i<=10; i++){
    console.log("chat")
}

// je veux afficher les nombre de 0 a 1000 , en ajoutant 2 a chaque fois
// 2, 4, 6 , 8 ...

// 3 facons d'incrémenter 1
// i++ 
// i=i+1 
// i+=1
for(let i=0; i<=1000; i=i+2){
    console.log(i)
}

// Je vais boucler sur tous les chiffre de 0 a 1000
// n'afficher en console que si le chifre est pair

for(let i=0; i<=1000; i++){
    if(i%2===0){
        console.log(i)
    }
}


// Poulet
// je veux afficher en console les lettres du mot poulet une par une 
let mot = "poulet"
for(let i=0; i<= mot.length -1;i++){
    // afficher la lettre a la position i 
    console.log(mot[i])
}

// j'ai une adresse mail : je teste si le mail contient bien un arobase
let mail = "nicolerobot@gmail.com"

for(let i=0; i<= mail.length-1;i++){
    // si la lettre que je suis entrain de lire est un arobase alors j'affiche :"il y a un arobase"
    if(mail[i]==="@"){
        console.log("il ya un arobase")
    }
}

// On peut aussi parcourir des tableau en prenant les elements un par un : 
let mood =["😊","😐","😒","😴"]

for(let i=0; i<= mood.length-1; i++){
    // a chaque etape j'affiche l'element de mon tableau qui est a la position i
    console.log(mood[i])
}


// une boucle speciale TABLEAUX : 
mood.forEach(tartampion=>{
    console.log(tartampion)
   
})
/*
array.forEach(element => {
    // le code a executer

});*/

