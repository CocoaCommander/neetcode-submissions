class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    isArraySpecial(nums: number[]): boolean {
        let bothEven = (a, b) => a % 2 === 0 && b % 2 === 0;
        let bothOdd = (a, b) => a % 2 !== 0 && b % 2 !== 0;
        for (let i = 1; i < nums.length; i++) {
            if (bothEven(nums[i], nums[i - 1]) || bothOdd(nums[i], nums[i - 1])) {
                return false;
            }
        }
        return true;
    }
}
