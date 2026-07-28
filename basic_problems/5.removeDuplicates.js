//Remove duplicates

a = [1,2,3,4,2,3,4,2,1,5,6,2,3,5,7]
function removeDuplicates(arr){
    return arr.filter((val,index,self)=>self.indexOf(val)==index)
}

//indexOf returns the first occuring element in the array
function removeDupicatesUsingSet(arr){
    return [...new Set(arr)];
}

//using reduce
function removeDuplicatesUsingReduce(arr){
    return arr.reduce((acc, curr)=>{
        //initially acc is a empty array 
       return acc.includes(curr) ? acc: [...acc, curr]
    },[])
}

// console.log(removeDuplicates(a))
// console.log(removeDupicatesUsingSet(a))
console.log(removeDuplicatesUsingReduce(a))
