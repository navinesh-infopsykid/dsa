/**
 * @param {string} s
 * @return {number}
 */

//My solution
const lengthOfLastWord = function(s) {
    const words = s.trim()
    for(let i=words.length; i>=0;i--){
        if(words[i]==' '){
            return words.length-i-1
        }
    }
    return words.length
};

//better solution
const lengthOfLastWord = function(s) {
    const words = s.trim().split(" ");
    return words[words.length - 1].length;
};