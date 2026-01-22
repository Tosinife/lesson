const inputEl =document.querySelector('input')
const checkbtn=document.querySelector("#check-btn")
const container = document.querySelector('.container')
const outputPara = document.createElement('p')


container.append(outputPara)
const friends = [
    {
name:"Timi",
message1: "You are the besttie of life",
message2:"I love you"
img:""},

{ name:"Deborah", 
message1:"My joy giver",
message2:"gist partner" },

{name: "Kenny",
message1:"A friend indeed",
message2:"Thanks for all you do"},

{name:"Wunmi",
message1:"My lover girl",
message2:"always clinging"}
];

checkbtn.addEventListener('click', ()=>{
    const name = inputEl.value

    if(friends[name]){
        friends[name]
        outputPara.textContent = friends[name]
    } 
    else if (name === ""){
        outputPara.textContent = "your name pls"
    }
    else{
          outputPara.textContent = `${name} You are not my friend`
        //console.log("You are not my friend")
    }
})