const pattern = 'oygbvr';
let input = 'obovrbrrorbybvborbybobrrbyoryyorbboyrybyyryvbyvoryyboyrbrvoobyrbroryoyobvvyooybbyvorvryvroororoooobbyvyryvboryyvbyvvorrbbryobooovvvyrvbobryyvbrobrrybbryrovbvoorooyrrborbrobrrbyvrryyrooborvrvrvrrrbryroybbrybyorbvyrrrybybrroyborryoyrboobbyybbyyvooryrrbvvborybyrororovyvvroyboybvovovvbrvvvoybbrrryoryrbyrbroboyorboyvvyrvbrvyrorryoovyrbrrobrrooobybbbbbbyoyorryrrovbyybbbyroobbyryroorvbvrrbboyyyrvbobybvybyyrrorbyyyyboyyybvryvoobvybovobrrrovbovrvoyrvvbyobbyorbbrybbyryyvovobororyrvyrrroyyvbyyorrrrrbyyryyoovvrrovobovoyyrobboyobybvryybyybyrbovooyyvrrrbrrybooybrvyyoryyoroyybvyvorvvbyyoyvovbbyrvbovrbyvoyrvbvvooyoryyrrbbbyobovrvvyoyrrbyyrvvbybvyobovbyyvorobrybbrorrbbbrvorvoyyybryrrrrbrobyyyrbbryvvobbbvybvvbrrbbrrrorrvyrbbrrbrrrbvbvbrbbbyvrorvoyovroyyryyvbbyybvoyybbyrobyobrbvbyybyyryrvbyrbrbrbyorybyyorryybrrbrbvyyvbbvyybvyoobyrvbovborbbyoybrrvyyvbyvrborvrbbbryvyryyoyvrvyrvyyrrybrorovovbvvvobooyvrvbyyoyrybrrobbvybvvvbryobboyrbrbyoyvvvboybrbrbbobybyyrbroyvbyvovrvbvbooovovbryobovrrryoryrybrybbvrvyrbvybrbrobobbyovrbbrrbbbryyorrbbvbyyorvvrrbbbborbovvrovvorooorro';

// star 1
function pos(pattern: string, inp:  string) {
    let currentPos = 0;
    let inputPos = 0;
    let count = 0;
    while (inputPos < inp.length) {
        while (pattern[currentPos] !== inp[inputPos]) {
            currentPos++;
            currentPos = currentPos % pattern.length;
            count++;
        }
        inputPos++;
        currentPos++;
        currentPos = currentPos % pattern.length;
        count++;
    }

    console.log(count);
}

pos(pattern, input);


// r to back as it is furthest away
// star 2;

let lengthenedInput = '';
let patternPos = pattern.length - 1;
let charCount: { [key: string]: number } = {};

for (let i = 0; i < input.length; i++) {
    if (!charCount[input[i]]) {
        charCount[input[i]] = 0;
    }

    charCount[input[i]]++;
}

while (patternPos >= 0) {
    const char = pattern[patternPos];
    lengthenedInput += char.repeat(charCount[char])

    patternPos--;
}
console.log(lengthenedInput);

pos(pattern, lengthenedInput);
