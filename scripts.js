function detectNetwork(phoneNumber){

    phoneNumber = phoneNumber.replace(/\D/g, "");

    if (phoneNumber.startsWith("234")) {
    phoneNumber = "0" + phoneNumber.slice(3);
  }

    else if (phoneNumber.startsWith("27")) {
    return "South African Network";
  }

    else if (phoneNumber.startsWith("1")) {
    return "American Network";
  }



  const prefix = phoneNumber.substring(0, 4)
  const firstThree = phoneNumber.substring(0, 3)
  const digitFour = prefix[3];

  if (["0", "3", "6"].includes(digitFour)){
    return "MTN"
  }
  if (["2"].includes(digitFour)){
    return "Airtel";
  }
  if (["5"].includes(digitFour)){
    return "Glo";
  }
  if (["9"].includes(digitFour)){
    return "9mobile";
  }

  else if (digitFour === "7") {
    if (firstThree === "081"){
        return "9mobile";
    }
    if 
    (firstThree === "080"){
        return "Glo";
    }
    if (firstThree === "090"){
        return "Airtel"
    }
  }

  else if (digitFour === "8") {
    if (["081", "090"].includes(firstThree)){
        return "9mobile"
    }
    if (["080", "070"].includes(firstThree)){
        return "Airtel"
    }
  }
  else if (digitFour === "1") {
    if (["081", "070"].includes(firstThree)){
        return "Glo"
    }
    if (firstThree === "090"){
        return "Airtel"
    }
  }

  else if (digitFour === "4"){
    if (firstThree === "081"){
        return "MTN"
    }
    if (firstThree === "090"){
        return "Airtel"
    }

  }

  else return "Unkown Network";

}
console.log(detectNetwork("+1 415 555 2671"))





//         MTN: [ "0803", "0703", "0903", "0806", "0706", "0813", "0810", "0814", "0816", "0906", "0913" ],
//         Airtel: [ "0802", "0808", "0708", "0701", "0812", "0901", "0902", "0904", "0907", "0912"],
//         "9mobile": [ "0809", "0817", "0818", "0908", "0909"],
//         Glo: ["0805", "0807", "0811", "0705", "0815", "0905", "0915"]
//     }   

//     const prefix = phoneNumber.substring(0, 4);

//    for (let network in networks) {

//         if (networks[network].includes(prefix)) {
//             return network;
//         }
//     }
//     return "Unknown Network";
// }
// console.log (detectNetwork("02079906127"));



