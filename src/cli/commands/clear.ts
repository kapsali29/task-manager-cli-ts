import { Command } from "commander";
import { clear } from "../../store";

export function ClearTasks(program: Command) {
  program
    .command("clear")
    .description("Clear all tasks")
    .action(async (options) => {
      await clear();
    });
}
