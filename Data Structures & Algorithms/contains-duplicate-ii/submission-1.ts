class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums: number[], k: number): boolean {
        let seen = new Map();
        for (let i = 0; i < nums.length; i++) {
            if (seen.has(nums[i]) && Math.abs(i - seen.get(nums[i])) <= k) {
                return true;
            }
            seen.set(nums[i], i);
        }
        return false;
    }
}
