const fs = require("fs");
const path = require("path");

function saveJobs(jobs) {

    const filePath = path.join(__dirname, "../data/jobs.json");

    fs.writeFileSync(
        filePath,
        JSON.stringify(jobs, null, 2),
        "utf8"
    );

    console.log(`\n✅ Saved ${jobs.length} jobs to data/jobs.json`);

}

module.exports = {
    saveJobs
};