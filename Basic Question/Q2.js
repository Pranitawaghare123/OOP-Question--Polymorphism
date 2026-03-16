// Create a Vehicle class with method start().
// Override it in Car, Bike, and Truck.

class Vehicle {
    start(){
        console.log("Vehicle is started")
    }
}
class Car extends Vehicle{
    start(){
        console.log("Car is started")
    }
}
class Bike extends Vehicle{
    start(){
        console.log("Bike is started")
    }
}
class Truck extends Vehicle{
    start(){
        console.log("Truck is started")
    }
}
let truck =new Truck()
truck.start()