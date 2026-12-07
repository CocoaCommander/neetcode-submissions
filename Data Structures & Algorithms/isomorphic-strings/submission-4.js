class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isIsomorphic(s, t) {
        let map = new Map();
        let seen = new Set();
        for (let i = 0; i < s.length; i++) {
            if (
                map.has(s.charAt(i)) && 
                map.get(s.charAt(i)) !== t.charAt(i)
                ) {
                return false;
            }

            if (
                !map.has(s.charAt(i)) &&
                seen.has(t.charAt(i))
            ) {
                return false;
            }

            if (!map.has(s.charAt(i))) {
                map.set(s.charAt(i), t.charAt(i));
            }

            seen.add(t.charAt(i));
        }
        return true;
    }
}
