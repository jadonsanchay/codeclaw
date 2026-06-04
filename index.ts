#!/usr/bin/env bun
import { Command } from "commander";
import { runWakeup } from "./tui/wakeup";


const program = new Command();

program
    .name("codeclaw-build")
    .description("CLI for codeclaw")
    .version("0.0.1");

program
    .command("wakeup")
    .description("Show the banner and pick cli or telegram")
    .action(async () => {
        await runWakeup()
    });

await program.parseAsync(process.argv);