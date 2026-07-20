function isPowerOfTwo(n){
    if(n<1){
        return false
    }
    while(n>1){
        if(n%2!==0){
            return false
        }
        n= n/2
    }
    return true

}
// console.log(isPowerOfTwo(4))
// console.log(isPowerOfTwo(8))
// console.log(isPowerOfTwo(12))

function isPowerOfTwoBitwise(n){
    if(n<1){
        return false
    }
    return (n & (n-1))===0

}

// console.log(isPowerOfTwoBitwise(12))
// console.log(isPowerOfTwoBitwise(16))

function isPowerOf2(n) {
    return n > 0 && (n & (n - 1)) === 0;
}
console.log(isPowerOf2(8))