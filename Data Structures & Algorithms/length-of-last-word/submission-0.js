class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLastWord(s) {
        let res = 0;
        let i = s.length - 1;
        while (s.charAt(i) === " ") {
            i--;
        }

        while (s.charAt(i) !== " " && i >= 0) {
            i--;
            res++;
        }

        return res;
    }
}
