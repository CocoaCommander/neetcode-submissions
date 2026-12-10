class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    isMonotonic(nums: number[]): boolean {
        let asc = true;
        let desc = true;

        // test asc
        for (let i = 1; i < nums.length; i++) {
            if (nums[i] < nums[i - 1]) {
                asc = false;
            }
        }

        // test desc
        for (let i = 1; i < nums.length; i++) {
            if (nums[i] > nums[i - 1]) {
                desc = false
            }
        }
        return asc || desc;
    }
}
