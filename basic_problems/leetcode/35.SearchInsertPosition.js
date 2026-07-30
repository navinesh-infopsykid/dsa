//Best Time complexity

const searchInsert = function(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] >= target) {
            return i;
        }
    }
    return nums.length;
};

//This is the code which i wrote on my own

const searchInsert = function(nums, target) {
    for(let i=0;i<nums.length;i++){

        if(i==0 && nums[i]>target){
            return 0
        }

        if(nums[i]==target){
            return i
        }else if(nums[i]<target && nums[i+1]>target ){
                return i+1
            
        }else if(i== nums.length-1 && nums[i]<target){
            return i+1
        }
    }
};
console.log(searchInsert([1,5,6],0))