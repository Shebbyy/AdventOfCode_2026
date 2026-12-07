const input = [
    'A is at 10606,13707',
    'B is +17,-161 from A',
    'C is -91,+60 from D',
    'E is at 10379,13888',
    'G is +0,-0 from H',
    'SHOVEL is between F and C',
    'F is at 9960,13817',
    'D is between E and B'
];

const pointMap: Map<string, { x: number; y: number }> = new Map();

console.log(pointMap);

function evalFrom(line: string) {
    const words = line.split(' ');

    // if origin point is not evaluated yet, we cannot yet eval new point
    const origin = pointMap.get(words[4]);
    if (!origin) return;

    const coords = words[2].split(',');

    const dx = parseInt(coords[0]);
    const dy = parseInt(coords[1]);

    const newPoint = {
        x: origin.x + dx,
        y: origin.y + dy
    };

    pointMap.set(words[0], newPoint);
}

function evalBetween(line: string) {
    const words = line.split(' ');

    const target = words[0];

    const a = pointMap.get(words[3]);
    const b = pointMap.get(words[5]);

    if (!a || !b) return;

    const diffX = b.x - a.x;
    const diffY = b.y - a.y;

    pointMap.set(target, {
        x: a.x + diffX,
        y: a.y + diffY
    });
}

// loop until all points have a proper position
//while (pointMap.size < inputs) {

    // check if position for each line can be calculated
    for (let i = 0; i < input.length; i++) {
        const line = input[i];

        if (line.includes('from')) {
            console.log(line);
            evalFrom(line);
        } else if (line.includes('between')) {
            evalBetween(line);
        } else if (line.includes('is at')) {
            // skip, already done beforehand
        } else {
            throw new Error("missing, debug: " + line);
        }
    }
//}


// todo alg
// get shovel
// recursively eval components until resolved

// check if position for each line can be calculated
for (let i = 0; i < input.length; i++) {
    const line = input[i];

    if (line.includes('from')) {
        evalFrom(line);
    } else if (line.includes('between')) {
        evalBetween(line);
    } else if (line.includes('is at')) {
        // skip, already done beforehand
    } else {
        throw new Error("missing, debug: " + line);
    }
}

