//Find longest word in the sentence

function findLongestWord(sentence){
    //to split the sentence
    const words = sentence.split(' ');

    //track the longest word
    let longestWord ='';

    for(const word of words){
        if(word.length > longestWord.length){
            longestWord=word
        }     
    }
    return longestWord
}
console.log(findLongestWord("the sun is the longest starinthesystem hehe "));