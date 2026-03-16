// Create Transport class with move().

// Override in:

// Airplane

// Boat

// Train.

class Transport{
    move(){
        console.log("Moving ......")
    }
}
class Airplane extends Transport{
    move(){
        console.log("Moving using Airplane")
    }
}

class Boat extends Transport{
    move(){
        console.log("Moving using Boat")
    }
}
class Train extends Transport{
    move(){
        console.log("Moving using Train")
    }
}

let train =new Train()
train.move()