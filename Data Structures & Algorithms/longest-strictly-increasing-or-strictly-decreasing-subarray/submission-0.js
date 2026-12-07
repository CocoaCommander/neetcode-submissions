class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestMonotonicSubarray(nums) {
        let ascStart = 0;
        let ascEnd = 0;
        let descStart = 0;
        let descEnd = 0;
        let ascLen = 0
        let descLen = 0;

        for (let i = 0; i < nums.length; i++) {
            if (i + 1 < nums.length && nums[i + 1] > nums[i]) {
                ascEnd++;
            } else {
                ascLen = Math.max(ascLen, ascEnd - ascStart + 1);
                ascStart = ascEnd;
            }

            if (i + 1 < nums.length && nums[i + 1] < nums[i]) {
                descEnd++;
            } else {
                descLen = Math.max(descLen, descEnd - descStart + 1);
                descStart = descEnd;
            }
        }

        return Math.max(ascLen, descLen);
    }
}
