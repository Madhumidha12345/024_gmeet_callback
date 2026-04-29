
function joinMeet(link, callback) {

    console.log("Opening meet link...");

    setTimeout(() => {

        let permission = true;

        if (permission) {
            callback(null, "Meeting joined successfully");
        } else {
            callback("Camera permission denied", null);
        }

    }, 2000);
}

console.log("Clicking meet link...");

joinMeet("https://meet.google.com/xyz"), (error, message) => {

    if (error) {
        console.log("Error:", error);
    } else {
        console.log("Success:", message);
        console.log("Class started...");   
    }
}