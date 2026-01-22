const inputEl = document.querySelector('input')
const checkbtn=document.querySelector("#check-btn")
//
//
const container = document.querySelector('.container')
const outputPara = document.createElement('p')

container.append(outputPara)
const beefObj = {
"ope": "fine",
"tope": "smile",
"sope": "happy"
};

//alert("rtfgyhuj")

// checkbtn.textContent= "Beeff"  //take into recognition the data 
// outputPara.innerText ="our output"  //no spacing in the console
// checkbtn.innerHTML =" CHECK NAME" //only picks the text but not the tags

// //text content and inner text cannot be used to iembbed tags to your web page

// console.log(inputEl)
// console.log(checkbtn)
// console.log(outputPara)
// //you do this to check if what you did is correct by checking it on your browser console

checkbtn.addEventListener('click', ()=>{
    const name = inputEl.value

    if(beefObj[name]){
        outputPara.textContent = beefObj[name]
    } 
    else if (beefObj=== " "){
        outputPara.textContent = "pls enter a name"
    }
    else{
          outputPara.textContent = `${beefObf} not on the list`
        console.log("the name is not a part")
    }
   // console.log(name) to check if the imput and the button are working corresponding
})
// alert("it is working")