// Create a Shape class with method draw().
// Create Circle and Rectangle classes that override draw().


class Shape{
    draw(){
        console.log("Drawing the shape............")
    }
}

class Circle1 extends Shape{
    draw(){
        console.log("Drawing the shape  circle............")
    }
}

class Rectangle extends Shape{
    draw(){
        console.log("Drawing the shape Rectangle............")
    }
}

let circle=new Circle1()
let rectangle =new Rectangle()
let shape=new Shape()
circle.draw()
shape.draw()
rectangle.draw()