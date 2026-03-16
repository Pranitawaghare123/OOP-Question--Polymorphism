// Create Logger class with log().

// Override it for:

// ConsoleLogger

// FileLogger
class Logger{
     constructor(){
        this.massages=[]
    }
    log(message){
         this.massages.push({"TypeLogger":"Logger",
       "Massage":message})
        console.log("Logger have log in !\nReason = "+message)
          console.log("---------------------------------------------")
    }
     checkLoginData(){
        console.log("Below Activity is get perform by Logger")
        console.log("---------------------------------------------")
        console.log(this.massages)
}
}
class ConsoleLogger extends Logger{
     constructor(){
        super()
       
    }
   log(message){
    this.massages.push({"TypeLogger":"ConsoleLogger",
       " Massage":message})
        console.log("ConsoleLogger have log in !\nReason = "+message)
          console.log("---------------------------------------------")
    }
      
}

class FileLogger extends Logger{
    constructor(){
        super()
       
    }
    log(message){
           this.massages.push({"TypeLogger":"FileLogger" ,
       " Massage":message})
        console.log("FileLogger have log in !\nReason = "+message)
          console.log("---------------------------------------------")
        
    }
  
}


function logger(type,msg){
    type.log(msg)
   
}
let type=new FileLogger()


logger(type,"Modified the data of project for library management ")
logger(type,"To check the data")
type.checkLoginData()
