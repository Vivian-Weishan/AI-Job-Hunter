function getRecommendation(score) {

    if (score >= 90) {
        return "⭐⭐⭐⭐⭐ Highly Recommended";
    }

    if (score >= 70) {
        return "⭐⭐⭐⭐ Recommended";
    }

    if (score >= 50) {
        return "⭐⭐⭐ Worth Considering";
    }

    if (score >= 30) {
        return "⭐⭐ Low Priority";
    }

    return "⭐ Not Recommended";

}

function scoreJobs(jobs, profile) {

    const scoredJobs = jobs.map(job => {

        let score = 0;
        const reasons = [];

        // -----------------------------
        // Location
        // -----------------------------
        if (job.location) {

            const location = job.location.toLowerCase();

            if (
                profile.preferredLocations.some(preferred =>
                    location.includes(preferred.toLowerCase())
                )
            ) {
                score += 40;
                reasons.push("Preferred Location");
            }
            else if (location.includes("queensland") || location.includes("qld")) {
                score += 20;
                reasons.push("Queensland");
            }
        }

        // -----------------------------
        // Employment Type
        // -----------------------------
        if (job.employmentType) {

            const employmentType = job.employmentType.toLowerCase();

            if (
                profile.employmentTypes.some(type =>
                    employmentType.includes(type.toLowerCase())
                )
            ) {
                score += 20;
                reasons.push("Employment Type Match");
            }
        }

        // -----------------------------
        // Keyword
        // -----------------------------
        if (job.title && job.keyword) {

            if (
                job.title.toLowerCase().includes(job.keyword.toLowerCase())
            ) {
                score += 30;
                reasons.push("Keyword Match");
            }
        }

        // -----------------------------
        // Salary
        // -----------------------------
        if (job.salary && job.salary.trim() !== "") {

            score += 10;
            reasons.push("Salary Listed");

        }

        return {

            ...job,

            analysis: {

            score: score,

            recommendation: getRecommendation(score),

            reasons: reasons

            }

        };

    });

    scoredJobs.sort((a, b) => b.analysis.score - a.analysis.score);

    return scoredJobs;

}

module.exports = {
    scoreJobs
};