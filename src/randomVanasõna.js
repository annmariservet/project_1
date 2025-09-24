const fs = require("fs");
const textRef = "txt/vanasõnad.txt";

fs.readFile(textRef, "utf8", (err, data) =>{
    if (err) {
        console.log(err);
    } else {
        randomWisdom(data);
    }
});

function randomWisdom(data){
    let oldWisdomList = data.split(";");
    let wisdomCount = oldWisdomList.length;
    let randomNumber = Math.round(Math.random() * (wisdomCount - 1));
    console.log("Tänane vanasõna: " + oldWisdomList[randomNumber]);
    return (oldWisdomList[randomNumber]);
}

module.exports = {randomWisdom}