class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    longestPalindrome(s: string): number {
        let res = 0;
        let pairs = new Set();
        for (let i = 0; i < s.length; i++) {
            if (pairs.has(s.charAt(i))) {
                res += 2;
                pairs.delete(s.charAt(i));
            } else {
                pairs.add(s.charAt(i));
            }
        }

        if (pairs.size !== 0) {
            res++;
        }

        return res;
    }
}
