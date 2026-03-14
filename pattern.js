const n = 4;
const length = 2 * n - 1;

for (let i = 0; i < length; i++) {

    let output = "";

    for (let j = 0; j < length; j++) {

        let distanceRow = i < n ? i : length - 1 - i;
        let distanceCol = j < n ? j : length - 1 - j;

        let layer = distanceRow < distanceCol ? distanceRow : distanceCol;

        output += (n - layer) + " ";
    }

    console.log(output);
}