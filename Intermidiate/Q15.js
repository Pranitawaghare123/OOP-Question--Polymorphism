// Create GameCharacter class with attack().

// Override in:

// Warrior

// Mage

// Archer.

class GameCharacter{
    attack(){
        console.log("Game Character have been attacked")
    }
}
class Warrior extends GameCharacter{ 
    attack(){
        console.log("Attacked by Warrior")
    }
}
class Mage extends GameCharacter{
    attack(){
        console.log("Attacked by Mage")
    }

}
class Archer extends GameCharacter{
    attack(){
        console.log("Attacked by Archer")
    }
}
function playing(type){
    type.attack()
}

let archer =new Archer()
playing(archer)