async function getText(card, selector) {

    const locator = card.locator(selector);

    if (await locator.count() === 0) {
        return null;
    }

    return (await locator.first().innerText()).trim();

}

async function searchSeek(page, keyword) {

    const searchUrl =
        `https://www.seek.com.au/${keyword
            .toLowerCase()
            .replace(/\s+/g, "-")}-jobs`;

    console.log(`\nSearching SEEK: ${keyword}`);

    await page.goto(searchUrl, {
        waitUntil: "domcontentloaded",
        timeout: 60000
    });

    // 给 JavaScript 一点时间渲染页面
    await page.waitForTimeout(5000);

    console.log("Page Title:", await page.title());
    console.log("Current URL:", page.url());

    await page.locator('[data-testid="job-card"]')
        .first()
        .waitFor({
            state: "visible",
            timeout: 60000
        });

    const cards = await page
        .locator('[data-testid="job-card"]')
        .all();

    const jobs = [];

    for (const card of cards) {

        const title = await getText(card, '[data-automation="jobTitle"]');

        const company = await getText(card, '[data-automation="jobCompany"]');

        const location = await getText(card, '[data-automation="jobLocation"]');

        const salary = await getText(card, '[data-automation="jobSalary"]');

        const postedDate = await getText(card, '[data-automation="jobListingDate"]');

        const description = await getText(card, '[data-automation="jobShortDescription"]');

        const classification = await getText(card, '[data-automation="jobClassification"]');

        const subClassification = await getText(card, '[data-automation="jobSubClassification"]');

        let employmentType = null;

        const paragraphs = await card.locator("p").allInnerTexts();

        const employment = paragraphs.find(text =>
            text.includes("Full time") ||
            text.includes("Part time") ||
            text.includes("Casual") ||
            text.includes("Contract") ||
            text.includes("Temporary") ||
            text.includes("Fixed term")
        );

        if (employment) {
            employmentType = employment
                .replace("This is a ", "")
                .replace(" job", "")
                .trim();
        }

        let link = null;

        const linkLocator = card.locator(
            '[data-automation="job-list-item-link-overlay"]'
        );

        if (await linkLocator.count()) {

            const href = await linkLocator.first().getAttribute("href");

            if (href) {
                link = "https://www.seek.com.au" + href;
            }

        }

        jobs.push({

            source: "SEEK",

            keyword,

            title,

            company,

            location,

            salary,

            employmentType,

            postedDate,

            description,

            classification,

            subClassification,

            link,

            matchScore: null,

            recommendation: null

        });

    }

    return jobs;

}

module.exports = {
    searchSeek
};