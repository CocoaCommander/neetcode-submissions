class Solution {
    /**
     * @param {string} num
     * @return {string}
     */
    largestGoodInteger(num: string): string {
        let res = "";
        for (let i = 2; i < num.length; i++) {
            if (
                num.charAt(i) === num.charAt(i - 1) &&
                num.charAt(i) === num.charAt(i - 2)
                ) {
                    if (num.charAt(i) === "0" && res === "" || res === "000") {
                        res = "000"
                    } else {
                    let max = Math.max(
                        parseInt(res) || 0, 
                        parseInt(
                            `${num.charAt(i - 2)}${num.charAt(i - 1)}${num.charAt(i)}`
                            )
                        );
                    res = `${max}`;
                    }

                }
        }
        return res;
    }
}
