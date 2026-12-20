/**
 * @param {number[]} nums
 * @return {number}
 */
var subArrayRanges = function(nums) {
    const n = nums.length;

    const total = (isMax) => {
        let ans = 0;
        const st = [];
        for (let r = 0; r <= n; r++) {
            while (st.length && (r === n ||
                   (isMax ? nums[st[st.length - 1]] < nums[r]
                          : nums[st[st.length - 1]] > nums[r]))) {
                const i = st.pop();
                const left = st.length ? st[st.length - 1] : -1;
                ans += nums[i] * (i - left) * (r - i);
            }
            if (r < n) st.push(r);
        }
        return ans;
    };

    return total(true) - total(false);
};
