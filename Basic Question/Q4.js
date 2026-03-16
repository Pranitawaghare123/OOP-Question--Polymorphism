// Create a Payment class with method pay(amount).
// Override it in:

// CreditCard

// UPI

// NetBanking

class Payment{
    pay(amount){
        console.log("You have pay the "+amount+" amount")
    }
}
class CreditCard extends Payment{
     pay(amount){
        console.log("You have pay the "+amount+" amount using creditCard ")
    }
}
class UPI extends Payment{
     pay(amount){
        console.log("You have pay the "+amount+" amount using UPI ")
    }
}
class NetBanking extends Payment{
     pay(amount){
        console.log("You have pay the "+amount+" amount using NetBanking ")
    }
}

let netBanking= new NetBanking()
netBanking.pay(4000)