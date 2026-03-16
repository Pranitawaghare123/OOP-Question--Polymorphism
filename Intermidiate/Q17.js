// Create Food class with prepare().

// Override in:

// Pizza

// Burger

// Pasta.

class Food{
    prepare(){
        console.log("Your Food in preparing")
    }
}

class Pizza extends Food{
    prepare(){
        console.log("Your Pizza is Prepared")
    }
}
class Burger extends Food{
 prepare(){
        console.log("Your Burger is Prepared")
    }
}
class Pasta extends Food{
 prepare(){
        console.log("Your Pasta is Prepared")
    }
}

function Order(type){
    type.prepare()
}

let pizza= new Pizza()
Order(pizza)