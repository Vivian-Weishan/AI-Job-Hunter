const fs = require("fs");
const path = require("path");

function generateDailyReport(jobs) {

    const reportPath = path.join(
        __dirname,
        "../reports/daily-report.html"
    );

    let html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>AI Job Hunter</title>
</head>

<body>

<h1>🤖 AI Job Hunter</h1>

<p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>

<p><strong>Total Jobs:</strong> ${jobs.length}</p>

<p><strong>Top Score:</strong> ${jobs[0]?.analysis.score ?? 0}</p>

<hr>

<h2>Today's Top Jobs</h2>

<p>
Total Jobs Found: ${jobs.length}
</p>

<p>
Generated:
${new Date().toLocaleString()}
</p>

<hr>

`;

    jobs.slice(0, 20).forEach(job => {

        html += `

<hr>

<h3>${job.title}</h3>

<p><strong>Company:</strong> ${job.company}</p>

<p><strong>Location:</strong> ${job.location}</p>

<p><strong>Salary:</strong> ${job.salary}</p>

<p>

<strong>Match Score:</strong>

<span style="color:green;font-size:20px;">

${job.analysis.score}

</span>

</p>

<p>${job.analysis.recommendation}</p>

${job.analysis.reasons
    .map(reason => `✅ ${reason}`)
    .join("<br>")}

<p>

<p>

<a
href="${job.link}"
target="_blank">

Apply on SEEK →

</a>

</p>

</p>

`;

    });

    html += `

</body>

</html>

`;

    fs.writeFileSync(reportPath, html);

    console.log("Daily report generated.");

    return html;

}

module.exports = {

    generateDailyReport

};