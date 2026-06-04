import { isCancel, select, text } from "@clack/prompts";
import chalk from "chalk";
import figlet from "figlet"
import { runCliMode } from "../modes/cli";
const BANNER_FONT = 'ANSI Shadow';
const SHADOW = chalk.hex('#6366f1')
const FACE = chalk.hex('#ffffff')
const BRAND = chalk.hex('#c084fc')

function printBannerWithShadow(ascii: string) {
    const bannerLines = ascii.replace(/\s+$/, '').split('\n')
    const maxLen = Math.max(...bannerLines.map(l => l.length), 0);
    const rowWidth = maxLen + 2;

    for (const line of bannerLines) {
        console.log(SHADOW((' ' + line).padEnd(rowWidth)));
    }
    process.stdout.write(`\x1b[${bannerLines.length}A`);
    for (const line of bannerLines) {
        console.log(FACE(line.padEnd(rowWidth)));
    }
    console.log();

}


export async function runWakeup() {
    let ascii: string;
    try {
        ascii = figlet.textSync("codeclaw", { font: BANNER_FONT, horizontalLayout: "full" })
    } catch (error) {
        ascii = figlet.textSync("codeclaw", { font: "Standard" })
    }

    printBannerWithShadow(ascii);

    const mode = await select({
        message: "Which mode do you want to use?",
        options: [
            {
                label: "CLI",
                value: "cli",
                hint: "Command line interface"
            },
            {
                label: "Telegram",
                value: "telegram",
                hint: "Telegram bot"
            },
            {
                label: "Exit",
                value: "exit",
                hint: "Exit the program"
            }
        ]
    });
    if (isCancel(mode) || mode === "exit") {
        console.log(chalk.dim('\n GoodBye.....  \n'))
        return;
    }

    if (mode === "cli") {
        await runCliMode();
    }
    else {
        console.log(chalk.dim("Starting telegram mode....."))
    }
}