let notes = [12,15,16]
let somme = 0
notes.forEach(note=>{
    somme = somme + note
})

let moyenne = somme / notes.length
console.log(moyenne)