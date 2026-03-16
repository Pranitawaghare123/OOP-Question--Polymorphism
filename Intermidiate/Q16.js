// Create Storage class with save(data).

// Override in:

// LocalStorage

// DatabaseStorage.

class Storage {
    save(data){
        console.log("data save in storage \nData : "+data)
    }
}
class localStorage extends Storage{
    save(data){
        console.log("Data save in the LocalStorage \nData : "+data)
    }
}
class DatabaseStorage extends Storage{
    save(data){
        console.log("Data save in Database \nData : "+data)
    }
} 

function saveData(type,data){
   type.save(data)
}

let storageL =new localStorage()
saveData(storageL,"Saving login details")