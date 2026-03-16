// Create Ticket class with price().

// Override in:

// MovieTicket

// FlightTicket.

class Ticket {
    price(price){
         console.log("Price of the plan ticket : "+price)
    }
}
class MovieTicket extends Ticket{
    price(price){
        console.log("Movie Ticket Price : ",+price)
    }
}
class FlightTicket extends Ticket{
    price(price){
        console.log("Flight Ticket Price : ",+price)
    }
}

function book(type,price){
    type.price(price)
}

let book1=new FlightTicket()
book(book1,3000)