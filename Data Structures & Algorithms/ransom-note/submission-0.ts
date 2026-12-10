class Solution {
    /**
     * @param {string} ransomNote
     * @param {string} magazine
     * @return {boolean}
     */
    canConstruct(ransomNote: string, magazine: string): boolean {
        let counts = new Array(26).fill(0);
        for (let i = 0; i < magazine.length; i++) {
            counts[magazine.charCodeAt(i) - "a".charCodeAt(0)]++;
        }
        
        for (let j = 0; j < ransomNote.length; j++) {
            if (counts[ransomNote.charCodeAt(j) - "a".charCodeAt(0)] === 0) {
                return false;
            }

            counts[ransomNote.charCodeAt(j) - "a".charCodeAt(0)]--;
        }
        return true;
    }
}
