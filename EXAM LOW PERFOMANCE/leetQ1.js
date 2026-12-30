nums =[2,4,6,7,8,9,10]

let target = 6;

var sum = function(nums,target){
const hashMap = new Map();

for (let i = 0; i < nums.length; i++) {
        const complment = target - nums[i];

        if (hashMap.has(complment)) {
            return [hashMap.get(complment), i];
        }

        hashMap.set(nums[i], i);
    }

    return [];
};

let result = sum(nums,target);

console.log(result);