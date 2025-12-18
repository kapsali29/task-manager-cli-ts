import { Command } from "commander";
import { NewTask, newTaskSchema } from "../../domain";
import { updateTask } from "../../store";

export function UpdateTask(program: Command) {
  program
    .command("update")
    .argument("<title>", "Task title to be retrieved")
    .argument("<priority>", "Task Priority")
    .argument("<due>", "Task due date")
    .argument("<state>", "Task status")
    .description("Update Task")
    .action(async (title, priority, due, state) => {
      const parsed: NewTask = newTaskSchema.parse({
        title,
        priority,
        due,
        state,
      });
      await updateTask(parsed);
      console.log(`Task: ${parsed.title} updated successfully`);
    });
}
