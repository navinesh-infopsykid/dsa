//Check if a string is a palindrome

function pallindrome(str){
    let reversedString = "";
    for (let i = str.length-1; i>=0; i--){
        reversedString+= str[i];
    }
    if(str === reversedString){
        return "Yes, Its a pallindrome"
    }else{
        return "No, Its not pallindrome"
    }
}
console.log(pallindrome("madame"))