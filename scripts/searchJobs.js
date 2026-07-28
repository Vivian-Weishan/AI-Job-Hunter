const { chromium } = require("playwright");
const profile = require("../config/profile");
const { searchSeek } = require("../services/seek");
const { scoreJobs } = require("../services/scoreJobs");
const { saveJobs } = require("../services/saveJobs");
const { generateDailyReport } = require("../services/reportGenerator");
const { sendEmail } = require("../services/emailService");

(async () => {

    // Launch Google Chrome
    const isGitHub = process.env.GITHUB_ACTIONS === "true";

    const browser = await chromium.launch({
        channel: isGitHub ? undefined : "chrome",
        headless: isGitHub
    });

    const page = await browser.newPage();

    let allJobs = [];

    // Search all keywords
    for (const keyword of profile.keywords) {

        console.log(`Searching SEEK: ${keyword}`);

        const jobs = await searchSeek(page, keyword);

        allJobs.push(...jobs);

    }

    await browser.close();

    console.log(`\nFound ${allJobs.length} jobs.`);

    // Score all jobs
    const scoredJobs = scoreJobs(allJobs, profile);

    // Save to JSON
    saveJobs(scoredJobs);

    const html = generateDailyReport(scoredJobs);

    try {

        await sendEmail(
        `📧 AI Job Hunter | ${new Date().toLocaleDateString()} | ${scoredJobs.length} Jobs`,
        html
    );

        console.log("✅ Email sent.");

    }
    catch (error) {

        console.error("❌ Failed to send email.");

        console.error(error.message);

}

console.log(`Saved ${scoredJobs.length} jobs.`);

    // Display Top Jobs
    console.log("\n========================================");
    console.log("        TOP RECOMMENDED JOBS");
    console.log("========================================");

    scoredJobs.slice(0, 10).forEach((job, index) => {

        console.log(`\n${index + 1}. ${job.title}`);
        console.log(`Company : ${job.company}`);
        console.log(`Location: ${job.location}`);
        console.log(`Score   : ${job.analysis.score}`);

        if (job.salary) {
            console.log(`Salary  : ${job.salary}`);
        }

        console.log(`Recommendation : ${job.analysis.recommendation}`);

        if (job.analysis.reasons.length > 0) {
            console.log(`Reasons : ${job.analysis.reasons.join(", ")}`);
        }

        console.log("----------------------------------------");

    });

})();