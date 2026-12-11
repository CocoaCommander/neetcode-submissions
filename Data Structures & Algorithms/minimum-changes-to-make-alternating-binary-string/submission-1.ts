class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    minOperations(s: string): number {
        let nextCharIsZero = s.charAt(0) === "1";
        let res = 0;
        for (let i = 1; i < s.length; i++) {
            if ((s.charAt(i) === "0") !== nextCharIsZero) {
                res++;
            }
            nextCharIsZero = !nextCharIsZero;
        }
        return Math.min(res, s.length - res);
    }
}
