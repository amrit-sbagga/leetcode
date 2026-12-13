/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function (s) {
    let res = "";

    for (let i of s) {
        if (!isNaN(i)) {
            console.log("i is", i);
            let z = res.charCodeAt(res.length - 1) + parseInt(i);
            res += String.fromCharCode(z);
        } else {
            res += i;
            console.log("else res is", res);
        }
    }
    return res
};
