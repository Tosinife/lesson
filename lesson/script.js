//1.tenary operator

// let answer= prompt("are you hungry")

// answer ==="yes"? console.log("have some rice"): console.log("keep enjoying yourself")


// let num1=2
// num2= 3

// num1 > num2? console.log("num1 greater than num2"): console.log("num2 is greater")
// // if the number is in a string, javascript will convert it  to a number; it call type coersion


// let name= prompt("what is your name")

// if(name ==="abi" || name === "obi"){
//    if(name === "abi")
//    {let typeOfAbi =prompt("which are you? (good or bad)") 
//    if(typeOfAbi === "good")
//     console.log("access granted");}
// }
// else {
//     console.log("access denied")
// }

// let namesArr =[
//     "tope",
//     "ayo",
//     "joy",
//     "femi",
//     "happiness",
//     "victory",
//     "gabi",
// ]
// // for(let name of namesArr){
// //     if(name=== "ayo" || name=== "gabi"){
// //         console.log(name + " " + "take your leave")
// //     }
// //    else{ 
// //     console.log(name+" "+ "welcome")}
// // }

// for(let i= 0; i<namesArr.length; i++){
//     if(namesArr[i] ==="ayo" || namesArr[i]=== "gabi")
//     {
//         console.log(namesArr[i] + " " + "take your leave")
//     } 
//     else{
//         console.log(namesArr[i] +" " +"welcome")
//     }  
// }

let disciple =[
    "peter",
    "andrew",
    "james",
    "john",
    "philip",
    "bartholomew",
    "thomas",
    "matthew",
    "james son of alphaeus",
    "judas",
    "simon",
    "judas iscariot",
]

for(let i=0; i<disciple.length; i++){
    if (disciple[i]==="judas iscariot"){
        console.log(disciple[i] + " " + "you are a betrayal")
    }
    else if (disciple[i]==="peter"){
        console.log(disciple[i] + " " + "you denied jesus")
    }
     else if (disciple[i]==="thomas"){
        console.log(disciple[i] + " " + "you doubted him")
    }
    else{
        console.log(disciple[i] + " " +"true disciple")
    }
}

