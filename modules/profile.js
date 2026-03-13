const fs = require("fs");

function getProfile(callback) {
    fs.readFile("data.json", "utf8", (err, data) => {
        if (err) {
            callback(err, null);
        } else {
            callback(null, JSON.parse(data));
        }
    });
}

module.exports = { getProfile };