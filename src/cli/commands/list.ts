import { Command } from "commander";
import { readTaskData } from "../../store";

export function listTasks(program: Command) {
  program
    .command("list")
    .description("List all tasks")
    .action(async (options) => {
      const tasks = await readTaskData();
      console.log(tasks);
    });
}
