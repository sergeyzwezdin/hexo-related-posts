const assert = require('assert');
const calculateIdfs = require('../lib/tfidf/calculateIdfs');

assert.deepStrictEqual(calculateIdfs({}), {});
assert.deepStrictEqual(calculateIdfs({ empty: {} }), {});

// Repeated occurrences in a document count once. Empty documents still contribute to the total.
assert.deepStrictEqual(
    calculateIdfs({
        first: { hexo: 7, blog: 2 },
        second: { hexo: 1, theme: 3 },
        empty: {}
    }),
    { hexo: Math.log(3 / 2), blog: Math.log(3), theme: Math.log(3) }
);

// Words shared by every document have zero IDF, even when a key also exists on Object.prototype.
assert.deepStrictEqual(
    calculateIdfs({
        first: { constructor: 2 },
        second: { constructor: 1 }
    }),
    { constructor: 0 }
);
