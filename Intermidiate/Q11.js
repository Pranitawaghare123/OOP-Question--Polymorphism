// Create a function makeSound(animal) that accepts any animal object and calls sound().

// Test with Dog, Cat, Cow.

class Animal{
    sound(){
        console.log("Animal making sound")
    }
}

class Dog extends Animal{
    sound(){
        console.log("Dog is making sound")
    }
}
class Cat extends Animal{
    sound(){
        console.log("Cat is making sound")
    }
}
class Cow extends Animal{
    sound(){
        console.log("Cow is making sound")
    }
}

function makingSound(animal){
    animal.sound()
}

let dog=new Dog()
let cat=new Cat()
let cow = new Cow()

makingSound(dog)
makingSound(cat)
makingSound(cow)