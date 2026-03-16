// Create a User class with method login().
// Override it in:

// Admin

// Customer

// Each prints different messages.

class User{
    login(){
        console.log("User have login ....")
    }
}
class Admin extends User{
     login(){
        console.log("Admin have login  ....")
    }
}
class Customer extends User{
     login(){
        console.log("Customer have login  ....")
    }
}
let customer = new Customer()
customer.login()