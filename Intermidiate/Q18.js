// Create Device class with turnOn().
// Override in
// Laptop
// Phone
// Tablet.

class Device{
     turnOn(){
        console.log("Device are Turning On")
     }
}

class Laptop extends Device{
    turnOn(){
        console.log("Laptop is turn on")
    }
}
class Phone extends Device{
     turnOn(){
        console.log("Phone is turn on")
    }
}
class Tablet extends Device{
     turnOn(){
        console.log("Tablet is turn on")
    }
}

function deviceOn(type){
     type.turnOn()
}
let laptop=new Laptop()
deviceOn(laptop)