class Solution {
    /**
     * @param {character[]} s
     * @return {void} Do not return anything, modify s in-place instead.
     */
    reverseString(s: string[]): void {
        let left = 0;
        let right = s.length - 1;

        while (left < right) {
            let leftChar = s[left];
            let rightChar = s[right];
            s[left] = rightChar;
            s[right] = leftChar;
            left++;
            right--;
        }
    }
}
