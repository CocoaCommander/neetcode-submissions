class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums: number[], k: number): boolean {
        let seen = new Map();
        for (let i = 0; i < nums.length; i++) {
            if (!seen.has(nums[i])) {
                seen.set(nums[i], i);
            } else if (Math.abs(i - seen.get(nums[i])) > k) {
                seen.set(nums[i], i);
            } else {
                return true;
            }
        }
        return false;
    }
}
