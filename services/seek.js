const { chromium } = require("playwright");

async function searchSeek(keyword) {

    const searchUrl =
        `https://www.seek.com.au/${keyword
            .toLowerCase()
            .replace(/\s+/g, "-")}-jobs`;

    console.log("\n======================================");
    console.log(`Searching SEEK: ${keyword}`);
    console.log("======================================");

    const browser = await chromium.launch({
        headless: false,
        channel: "chrome"
    });

    const page = await browser.newPage();

    await page.goto(searchUrl);

    // 等职位标题出现
    await page
        .locator('[data-automation="jobTitle"]')
        .first()
        .waitFor();

    // 获取所有职位标题
    const jobs = await page
        .locator('[data-automation="jobTitle"]')
        .all();

    const jobsData = [];

    for (const job of jobs) {

        const title = await job.innerText();

        jobsData.push({

        source: "SEEK",

        keyword,

        title,

        company: null,

        location: null,

        salary: null,

        employmentType: null,

        postedDate: null,

        link: null,

        description: null,

        matchScore: null,

        recommendation: null

    });

    }

    await browser.close();

    return jobsData;

}

module.exports = {
    searchSeek
};