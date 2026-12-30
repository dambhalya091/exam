function nextlarge(nums) {
    let n = nums.length;
    let ans = new Array(n).fill(-1);
    let set = [];

    for (let i = n - 1; i >= 0; i--) {
        while (set.length > 0 && set[set.length - 1] <= nums[i]) {
            set.pop();
        }
        if (set.length > 0) {
            ans[i] = set[set.length - 1];
        }
        set.push(nums[i]);
    }

    return ans;
}

let nums =[2,5,8,99,76];
console.log(nextlarge(nums));
