const { randomUUID } = require('crypto');

function getUniqIdValue() {
    return randomUUID();
}

module.exports = getUniqIdValue;