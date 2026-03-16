// Create Payment objects and process payments using a single function.
class Payment{
    pay(amount){
        if(amount !== undefined){
        console.log("You have pay the "+amount+" amount")
        } else{
             console.log("Your trying to pay but you have not given the amout")
        }
    }
}
class CreditCard extends Payment{
     pay(amount){
        if(amount !== undefined){
        console.log("You have pay the "+amount+" amount using creditCard ")
        } else{
             console.log("Your trying to pay but you have not given the amout")
        }
    }
}
class UPI extends Payment{
     pay(amount){
        if(amount !== undefined){
        console.log("You have pay the "+amount+" amount using UPI ")
        } else{
             console.log("Your trying to pay but you have not given the amount")
        }
    }
}
class NetBanking extends Payment{
     pay(amount){
        if(amount !== undefined){
        console.log("You have pay the "+amount+" amount using NetBanking ")
        }
        else{
             console.log("Your trying to pay but you have not given the amout")
        }
    }
}

function Pay(type){
  type.pay(3)
}
let netBanking=new NetBanking()
Pay(netBanking)