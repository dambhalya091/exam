function reverse(nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
   
    [nums[left], nums[right]] = [nums[right], nums[left]];
    left++;
    right--;
  }

  return nums;
}

const nums = [1, 4, 2, 5, 3];

reverse(nums);
console.log(nums)








