var findFarmland = function(land) {
    let n = land.length, m = land[0].length,
        ans = [], i, j, x, y, k
    for (i = 0; i < n; i++) {
        for (j = 0; j < m; j++) {
            if (land[i][j] == 1) {
                x = j
                while (x < m && land[i][x] == 1) {
                    land[i][x] = 0
                    x ++
                }
                y = i + 1
                while (y < n && land[y][j] == 1) {
                    for (k = j; k < x; k++) 
                        land[y][k] = 0
                    y ++
                }
                ans.push([i, j, y - 1, x - 1])
            }
        }
    }
    return ans
};
