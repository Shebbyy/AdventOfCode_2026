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

let guaranteedPositions: string[] = input.filter((line) => line.includes('is at'));

const inputs = input.length;
const pointMap: Map<string, { x: number; y: number }> = new Map();

// process first to avoid redundant loops
guaranteedPositions.forEach((line) => {
    const [name, position] = line.split(' is at ');

    const [x, y] = position.split(',').map((p) => parseInt(p, 10));

    pointMap.set(name, { x, y });
});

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

}

// loop until all points have a proper position
//while (pointMap.size < inputs) {

    // check if position for each line can be calculated
    for (let i = 0; i < input.length; i++) {
        const line = input[i];

        if (line.includes('from')) {
            evalFrom(line);
        } else if (line.includes('between')) {
            evalBetween(line);
        } else if (line.includes('is at')) {
            continue;
        } else {
            throw new Error("missing, debug: " + line);
        }
    }
//}
