const CHARS = {
    alphabet: 'abcdefghijklmnopqrstuvwxyz',
    alphaNumeric: 'abcdefghijklmnopqrstuvwxyz0123456789',
    numeric: '0123456789',
};

function randomChars(charset, length) {
    return Array.from(
        { length },
        () => charset[Math.floor(Math.random() * charset.length)]
    ).join('');
}

function generateAlphabet(length) {
    return randomChars(CHARS.alphabet, length);
}

function generateAlphaNumeric(length) {
    return randomChars(CHARS.alphaNumeric, length);
}

function generateNumeric(length) {
    return randomChars(CHARS.numeric, length);
}

function generateKTP() {
    return generateNumeric(16);
}

function generateEmail() {
    return `test_${generateAlphaNumeric(8)}@mail.com`;
}

module.exports = {
    generateAlphabet,
    generateAlphaNumeric,
    generateNumeric,
    generateKTP,
    generateEmail,
};