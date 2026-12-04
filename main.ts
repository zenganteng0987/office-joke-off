import { mkdirSync, writeFileSync } from "node:fs";

const setup = "I told my boss my workload was crushing me,";
const punchline =
  "so he promoted the workload to senior workload and gave it its own team.";

const joke = `${setup} ${punchline}`;

if (joke.length === 0 || joke.length >= 200) {
  throw new Error("joke must be between 1 and 199 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
