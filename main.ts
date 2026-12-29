import { copyFileSync, mkdirSync } from "node:fs";

const listPath = new URL("./POSTS.json", import.meta.url);
mkdirSync("/output", { recursive: true });
copyFileSync(listPath, "/output/POSTS.json");
console.log("copied: boost x post list for 30 december");
