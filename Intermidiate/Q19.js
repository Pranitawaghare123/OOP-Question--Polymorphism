// Create Message class with format().

// Override in:

// HTMLMessage

// TextMessage.

class Message {
    format(){
        console.log("Format of massage is not defined")
    }
}
class HTMLMessage extends Message{
    format(){
        console.log("Message is in HTML format ")
    }
}

class TextMessage extends Message{
    format(){
        console.log("Message is in Text Format")
    }
}

function messageFormat(type){
   type.format()
} 

let html=new HTMLMessage()
messageFormat(html)