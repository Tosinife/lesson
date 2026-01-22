const acctNuminput = document. querySelector("#acct-num")
const acctPininput = document. querySelector("#acct-pin")
const proceedBtn = document. querySelector("#proceed-btn")
const atmForm = document. querySelector("form")


const accounts =[
{
firstname:"Samuel",
lastnae:"inaolaji",
gender:"male",
acctNum: 97458453 ,
acctPin: 6666,
bal: 985954
},

{
firstname:"Sunday",
lastnae:"ope",
gender:"male",
acctNum:56757364,
acctPin:7843,
bal: 7309
},

{
firstname:"Fortunatus",
lastnae:"Felix",
gender:"male",
acctNum:11111111,
acctPin:1111,
bal: 7000
},

{
firstname:"Tolu",
lastnae:"Olowo",
gender:"female",
acctNum:22222222,
acctPin:9999,
bal: 9000,
currency: "naira"
},
]

function currency( name){
    name = accounts.currency
                alert(`${c==="usd"? "$": c === "Naira"? "#": c==="gbp"? "gbp": "unknown currency"}${account.bal}`)
}

atmForm.addEventListener("submit", (event)=>{
    event.preventDefault()

    for(let account of accounts){
        if(account.acctNum === number(acctNuminput.value)){
        if(account.acctNum === Number(acctNuminput.value) && account.acctPin === Number(acctPininput.value) ) {
            const answer =    prompt(`(good after ${account.gender === "male"? "Mr": "Ms"} ${account.firtname}, what do you want to do today?\n1) check Balance. \n2 Withdraw. \n3 Transfer.`)

            if (answer ===1){
                let c = account.currency
                alert(`${c==="usd"? "$": c === "Naira"? "#": c==="gbp"? "gbp": "unknown currency"}${account.bal}`)
            } else if (answer === 2){
                const withdrawalamount = number(prompt("how much"))

                if (withdrawalamount > account.bal){
                 const balance =  account.bal- withdrawamount
                 alert("insufficient funds")

                 
                }else if( withdrawalamount) {

                    const balance =  account.bal- withdrawamount
                   
                }

                  alert(`${currency(account.currency)} ${withdrawalmount} balance is ${currency (account.currency)} ${balance}`)
                   alert(`${currency(account.currency)} ${withdrawalmount} balance is ${currency (account.currency)} ${balance}`)
            
        }
            }
            
        }else if (answer ===3){

        }
    }
} 
)

