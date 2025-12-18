import { Command } from "commander";
import { get } from "../../store";

export function GetTask(program: Command) {
  program
    .command("get")
    .argument("<title>", "Task title to be retrieved")
    .description("List all tasks")
    .action(async (title) => {
      const task = await get(title);
      console.log(task);
    });
}
