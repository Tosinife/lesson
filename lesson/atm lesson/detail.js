const actN = document.querySelector("#act-N")
const actP = document.querySelector("#act-P")
const loginbutton = document.querySelector("#login")
const div = document.querySelector("#div")


const actdetails = [
    {
        name:"Adebayo ope",
        age: 25,
        sex: "F",
        accountNum: 111111111,
        accountPin:9999,
        currency: "Naira",
        accountBal:90734670
    },

     {
        name:"Oni Timi",
        age: 36,
        sex: "M",
        accountNum: 222222222,
        accountPin:8888,
        currency: "dollar",
        accountBal:5000
    },

     {
        name:"Olusola Deborah",
        age: 28,
        sex: "F",
        accountNum: 333333333,
        accountPin:7777,
        currency: "pounds",
        accountBal:857000
    },

     {
        name:"Inaolaji Samuel",
        age: 29,
        sex: "M",
        accountNum: 444444444,
        accountPin:6666,
        currency: "Euro",
        accountBal:90734670
    },

     {
        name:"Ojo Olaide",
        age: 40,
        sex: "M",
        accountNum: 555555555,
        accountPin:5555,
        currency: "Rupee",
        accountBal: 99999070
    },

     {
        name:"Owoseni Olamide",
        age: 70,
        sex: "F",
        accountNum: 666666666,
        accountPin:4444,
        currency: "Swiss",
        accountBal: 876308200
    },

     {
        name:"Ade Ayo",
        age: 17,
        sex: "F",
        accountNum: 777777777,
        accountPin:3333,
        currency: "Yuan",
        accountBal:907859003
    },


     {
        name:"Taiwo Busayo",
        age: 23,
        sex: "F",
        accountNum: 888888888,
        accountPin:2222,
        currency: "Yen",
        accountBal:997658670
    },


     {
        name:"Steven Olowa",
        age: 25,
        sex: "M",
        accountNum: 999999999,
        accountPin:1111,
        currency: "Rand",
        accountBal:90734670
    }
]

function currency (currency){
    currency = actdetails.currency
    alert (`${c==="Rand"? "R": c= "Yen"? "Y":c= "Yuan"? "Rmb":"Swiss"? "S":c= "Rupee"? "R":c= "Euro"? "E":c= "Pounds"? "P":c= "Dollar"? "$":c= "Naira"? "#": "Unknown currency"} ${actdetails.accountBal}`)

}


loginbutton.addEventListener("click", (event) => {
    event.preventDefault()
    
    const accountNum = Number(actN.value);
    const accountPin = Number(actP.value);

   

    for(let account of actdetails){
    const user = actdetails.find(account.accountNum === accountNum && account.accountPin === accountPin);
    if (user){
        const url = `login.html?nmae=${encodeURIComponent(user.name)}&bal=${user.window.location.href =url}`

       
    }else{}
}

})