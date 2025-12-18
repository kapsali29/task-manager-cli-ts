import { Command } from "commander";
import { newTaskSchema, NewTask } from "../../domain";
import { store } from "../../store";

export function addTask(program: Command) {
  program
    .command("add")
    .description("Add a new task")
    .argument("<title>", "Task Title")
    .argument("<priority>", "Task priority")
    .argument("<due>", "Due Date")
    .argument("<state>", "task status")
    .action(async (title, priority, due, state) => {
      try {
        const parsed: NewTask = newTaskSchema.parse({
          title,
          priority,
          due,
          state,
        });
        await store(parsed);
      } catch (error) {
        console.log(error);
      }
    });
}
