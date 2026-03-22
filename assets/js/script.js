const passwordOptions = {
  num: "0123456789",
  specialChar: "!@#$%&'()*+,^-./:;<=>?[]_`{~}|",
  lowerCase: "abcdefghijklmnopqrstuvwxyz",
  upperCase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
};

let generatePassword = function(){
  let passInfo ="";
  const passChars = [];

  let characterAmount = parseInt(window.prompt("Enter the amount of characters you want your password (Must be between 8-128 characters"));
  if (characterAmount >= 8 && characterAmount<129){
    
    const getInteger =window.confirm("Would you like to include NUMBERS?")
    if (getInteger){
      passInfo += passwordOptions.num;
      passChars.push(getRandomChar(passwordOptions.num));
    }

    const getSpecialCharacters = window.confirm("Would you like to include Special Characters?")

    if (getSpecialCharacters){
      passInfo += passwordOptions.specialChar
      passChars.push(getRandomChar(passwordOptions.specialChar))
    }

    const getLowerCase = window.confirm("Would you like to include LOWERCASE characters?")

    if (getLowerCase){
      passInfo+=passwordOptions.lowerCase;
      passChars.push(getRandomChar(passwordOptions.lowerCase))
    }

    const getUpperCase=window.confirm("Would you like to include UPPERCASE characters?")

    if (getUpperCase){
      passInfo += passwordOptions.upperCase
      passChars.push(getRandomChar(passwordOptions.upperCase))
    }

    if (!passInfo){
      window.alert("You need to select at least one option,Please try again");
      return generatePassword();
    }

    while (passChars.length<characterAmount){
      passChars.push(getRandomChar(passInfo));

    }

    for (let i=passChars.length-1;i>0;i--){
      const swapIndex = Math.floor(Math.random() *(i+1));
      const temp = passChars[i]
      passChars[i] = passChars[swapIndex]
      passChars[swapIndex]=temp

    }

    return passChars.join("")

  }
  else {
    window.alert("You need to provide a valid length!")
    return ""
  }

};

let getRandomChar = function(fromString){
  return fromString[Math.floor(Math.random()*fromString.length)];
}

let generateBtn = document.querySelector("#generate");


function writePassword(){
  let password = generatePassword();
  let passwordText = document.querySelector("#password");
  passwordText.value = password;
}

generateBtn.addEventListener("click",writePassword);

let copyPass = function(){
  const copyPass = document.getElementById("password");
  navigator.clipboard.writeText(copyPass.value);

  window.alert("Your password has been copied!");
}