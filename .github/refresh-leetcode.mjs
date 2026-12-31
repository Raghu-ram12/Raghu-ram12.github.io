import { readFile, writeFile } from "node:fs/promises";

const file = new URL("../leetcode.json", import.meta.url);
const { username } = JSON.parse(await readFile(file, "utf8"));
if (!username) {
    console.warn("Set username in leetcode.json to enable automatic rating updates.");
    process.exit(0);
}

const response = await fetch("https://leetcode.com/graphql/", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com/"
    },
    body: JSON.stringify({
        query: "query Rating($username: String!) { userContestRanking(username: $username) { rating } }",
        variables: { username }
    }),
    signal: AbortSignal.timeout(15000)
});
if (!response.ok) throw new Error(`LeetCode returned HTTP ${response.status}`);

const { data, errors } = await response.json();
const score = data?.userContestRanking?.rating;
if (errors?.length || !Number.isFinite(score) || score <= 0) {
    throw new Error("No valid contest rating returned. Keeping the previous rating.");
}
const rating = Math.round(score);
await writeFile(file, JSON.stringify({ username, rating }, null, 2) + "\n");
console.log(`LeetCode rating for ${username}: ${rating}`);
