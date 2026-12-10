class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    backspaceCompare(s: string, t: string): boolean {
        let stack = [];
        let storage = [s, t];

        for (let i = 0; i < 2; i++) {
            for (let j = 0; j < storage[i].length; j++) {
                let char = storage[i].charAt(j);
                if (char === "#") {
                    stack.pop();
                } else {
                    stack.push(char);
                }
            }
            storage[i] = stack.join('');
            stack = [];
        }

        return storage[0] === storage[1];
    }
}
