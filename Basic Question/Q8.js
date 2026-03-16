// Create Media class with play().

// Override in:

// Audio

// Video.

class Media {
    play(){
        console.log("Played the media")
    }
}
class Audio extends Media{
    play(){
        console.log("Played the Audio")
    }
}

class Video extends Media{
    play(){
        console.log("Played the Video")
    }
}

let video=new Video()
video.play()