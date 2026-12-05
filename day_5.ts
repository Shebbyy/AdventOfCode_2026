const buttons = [
    '[6]',
    '[*9]',
    '[1->9]',
    '[/3]',
    '[*7]',
    '[0->9]',
    '[3]',
    '[oct]',
    '[bksp]',
    '-' // marker for nothing pressed
];

// from example
//const buttons = [
//    '[9]',
//    '[*9]',
//    '[/2]',
//    '[1->9]',
//    '[oct]',
//    '[bksp]',
//    '-' // marker for nothing pressed
//];


const combinations: string[][] = [];

function generatePermutations(combination: string[] | undefined) {
    if (!combination) {
        for (const button of buttons) {
            generatePermutations([button, '', '']);
        }
    } else if (combination[0] && combination[1] && combination[2]) {
        combinations.push(combination);
    } else {
        for (const button of buttons) {
            if (!combination[1]) {
                generatePermutations([combination[0], button, combination[2]]);
            } else {
                generatePermutations([combination[0], combination[1], button]);
            }
        }
    }
}

// schema for buttons are all single digit, therefore can be handled with at, otherwise regex would be easiest alternative
function handleAddDigitButton(button: string, currentVal: number): number {
    const digit = parseInt(button.at(1) as string);
    if (currentVal != 0) {
        currentVal = parseInt(currentVal.toString() + digit.toString());
    } else {
        currentVal = digit;
    }
    return currentVal;
}

function handleMultiplyButton(button: string, currentVal: number): number {
    const digit = parseInt(button.at(2) as string);
    return currentVal * digit;
}

function handleDivisionButton(button: string, currentVal: number): number {
    const digit = parseInt(button.at(2) as string);
    return Math.floor(currentVal / digit);
}

function handleReplaceButton(button: string, currentVal: number): number {
    const oldDigit = parseInt(button.at(1) as string);
    const newDigit = parseInt(button.at(4) as string);
    return parseInt(currentVal.toString().replaceAll(oldDigit.toString(), newDigit.toString()));
}

function handleOctalButton(currentVal: number): number {
    // convert to octal, then parse with decimal
    const octal = currentVal.toString(8);
    return parseInt(octal, 10);
}

function handleBackspaceButton(currentVal: number): number {
    const stringVal = currentVal.toString();
    if (stringVal.length === 1) {
        return 0;
    }

    return parseInt(stringVal.slice(0, -1));
}

function evaluateCombinations(combinations: string[][]): Set<number> {
    const resultVals: Set<number> = new Set();

    combinations.forEach((combination) => {
        let val: number =  0;

        combination.forEach((button) => {
            if (button.match(/\[[0-9]]/g)) {
                val = handleAddDigitButton(button, val);
            } else if (button.includes("*")) {
                val = handleMultiplyButton(button, val);
            } else if (button.includes("/")) {
                val = handleDivisionButton(button, val);
            } else if (button.includes('->')) {
                val = handleReplaceButton(button, val);
            } else if (button === "[oct]") {
                val = handleOctalButton(val);
            } else if (button === "[bksp]") {
                val = handleBackspaceButton(val);
            }
        });

        resultVals.add(val);
    });

    return resultVals;
}

generatePermutations(undefined);


const res = evaluateCombinations(combinations);
let sum = 0;
res.forEach((val) => sum += val);
console.log(res.values().toArray().sort((a, b) => a - b));
console.log(sum);
