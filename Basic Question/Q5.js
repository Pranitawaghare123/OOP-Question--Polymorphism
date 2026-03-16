// Create Animal class with sound() method.
// Override it in:

// Dog

// Cat

// Cow

class Animal{
    sound(){
        console.log("Animal Making sound")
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

let cow=new Cow()
cow.sound()