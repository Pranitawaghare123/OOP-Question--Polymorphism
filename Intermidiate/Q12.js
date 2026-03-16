// Create Shape objects and store them in an array.

// Loop through the array and call draw().

class Shape{
    draw(){
        console.log("Drawing ..........")
    }
}
class Circle extends Shape{
    draw(){
        console.log("Drawing the circle")
    }
}
class Triangle extends Shape{
    draw(){
        console.log("Drawing the Triangle")
    }
}
class Square extends Shape{
    draw(){
        console.log("Drawing the square")
    }
}
class Rectangle extends Shape{
    draw(){
        console.log("Drawing the Rectangle")
    }
}

let circle=new Circle()
let triangle=new Triangle()
let square=new Square()
let rectangle =new Rectangle()
let shape=[circle,triangle,square,rectangle]
for(let i=0;i< shape.length;i++){
    let shape1=shape[i]
   shape1.draw()
}