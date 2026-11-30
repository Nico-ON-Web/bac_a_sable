let age =Number(prompt("Quel est ton age ? "))

// si l'age est plus petit que 12
if(age<12){
    console.log("Enfant")
}else if(age>=12 && age<=18){
    console.log("Adolescent")
}else{
    console.log("Adulte")
}