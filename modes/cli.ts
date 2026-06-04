import chalk from "chalk"
import { select, isCancel, text } from "@clack/prompts"


export async function runCliMode() {
    while (true) {
        const mode = await select({
            message: "Choose CLI sub-mode ",
            options: [
                {
                    label: "Agent Mode",
                    value: "agent"
                },
                {
                    label: "Plan Mode",
                    value: "plan"
                },
                {
                    label: "Ask Mode",
                    value: "ask"
                },
                {
                    label: "Back to main menu",
                    value: "back"
                }
            ]
        });

        if (isCancel(mode) || mode === "back") return;

        if (mode === "agent") {
            console.log(chalk.hex("#f97316")("Agent Mode"));
            //code will be written here 
        }
        if (mode === "plan") {
            console.log(chalk.hex("#f97316")("Plan Mode"));
            //code will be written here
        }
        if (mode === "ask") {
            console.log(chalk.hex("#f97316")("Ask Mode"));
        }
        if (mode !== "ask" && mode !== "agent" && mode !== "plan") {
            console.log(chalk.red("Invalid mode"));
        }

    }
}   