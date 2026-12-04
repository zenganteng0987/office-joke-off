import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I told my boss my workload was crushing me, so he promoted the workload to senior workload and gave it its own team.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
