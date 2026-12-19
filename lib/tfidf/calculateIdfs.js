const calculateIdfs = (wordVectors) => {
    const documents = Object.values(wordVectors);
    const frequencies = new Map();

    // Each key already represents one distinct word in this document.
    for (const document of documents) {
        for (const word of Object.keys(document)) {
            frequencies.set(word, (frequencies.get(word) || 0) + 1);
        }
    }

    const idfs = {};
    for (const [word, count] of frequencies) {
        idfs[word] = Math.log(documents.length / count);
    }
    return idfs;
};

module.exports = calculateIdfs;
