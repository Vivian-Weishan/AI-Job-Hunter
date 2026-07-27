const profile = require("../config/profile");
const { searchSeek } = require("../services/seek");
const { saveJobs } = require("../services/saveJobs");

async function run() {

    let allJobs = [];

    for (const keyword of profile.keywords) {

        const jobs = await searchSeek(keyword);

        allJobs = allJobs.concat(jobs);

    }

    console.log("\n======================================");
    console.log(`Total Jobs Found: ${allJobs.length}`);
    console.log("======================================");

    saveJobs(allJobs);

}

run();