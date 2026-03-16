// Create Notification class with send().

// Override in:

// EmailNotification

// SMSNotification

// PushNotification.

class Notification {
    send(){
        console.log("Sended the notification")
    }
}

class EmailNotification extends Notification{
    send(){
        console.log("Sended notification using Email")
    }
}

class SMSNotification extends Notification{
    send(){
        console.log("Sended notification using SMS")
    }
}

class PushNotification extends Notification{
    send(){
        console.log("push the notification")
    }
}
let pushNotification = new PushNotification()
pushNotification.send()