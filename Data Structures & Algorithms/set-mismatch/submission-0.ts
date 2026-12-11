class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    findErrorNums(nums: number[]): number[] {
        let dupe = 0;
        let missing = 0;

        let set = new Set();

        for (let i = 0; i < nums.length; i++) {
            if (set.has(nums[i])) {
                dupe = nums[i];
            }
            set.add(nums[i]);
        }

        for (let j = 0; j < nums.length; j++) {
            if (!set.has(j + 1)) {
                missing = j + 1;
            }
        }

        return [dupe, missing];
    }
}
