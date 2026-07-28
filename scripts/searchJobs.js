const { chromium } = require("playwright");

const profile = require("../config/profile");
const { searchSeek } = require("../services/seek");
const { saveJobs } = require("../services/saveJobs");

async function run() {

    const browser = await chromium.launch({
        headless: false,
        channel: "chrome"
    });

    const page = await browser.newPage();

    let allJobs = [];

    for (const keyword of profile.keywords) {

        const jobs = await searchSeek(page, keyword);

        allJobs.push(...jobs);

    }

    await browser.close();

    saveJobs(allJobs);

}

run();