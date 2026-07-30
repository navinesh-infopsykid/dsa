//Given an integer numRows return the first numRows of Pascal's triangle

function generateRows (numRows){
    let res = [];
    if(numRows>=1)res.push([1]);
    if(numRows>=2)res.push([1,1]);

    //main logic
    for (let i = 2; i<numRows; i++){
        let first = 1;
        let last = 1;
        let prevArr = res[i-1];

        if(prevArr.length === 2){
            res.push([first, first+last, last]);
        }else{
            
        }
        
    }


    return res;
}