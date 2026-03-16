// Create Document class with open().

// Override in:

// PDF

// Word

// Excel.

class Document {
    open(){
        console.log("Open the Document")
    }
}

class PDF extends Document{
     open(){
        console.log("Open the Document in PDf Format")
    }
}

class Word extends Document{
     open(){
        console.log("Open the Document in Word Format")
    }
}


class Excel extends Document{
     open(){
        console.log("Open the Document in Excel Format")
    }
}

let excel =new Excel()
excel.open()