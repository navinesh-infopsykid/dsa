console.log("Fibonacci")
function fibonacci(x){
   const fib = [0,1];
   for(let i = 2; i< x; i++){
    fib[i]= fib[i-1]+ fib[i-2]
   }
   return fib
}

console.log(fibonacci(2))
console.log(fibonacci(4))
console.log(fibonacci(7))