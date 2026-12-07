class Solution {
    /**
     * @param {string[]} words
     * @return {boolean}
     */
    makeEqual(words) {
        let freq = new Map();
        for (let i = 0; i < words.length; i++) {
            for (let j = 0; j < words[i].length; j++) {
                let c = words[i].charAt(j)
                freq.set(c, (freq.get(c) || 0) + 1);
            }
        }

        for (const val of freq.values()) {
            if (val % words.length !== 0) {
                return false;
            }
        }

        return true;
    }
}
