import { z } from "zod";

const priorityEnum = z.enum(["low", "medium", "high"]);
const taskStatus = z.enum(["todo", "in-progress", "completed", "blocked"]);

const newTaskSchema = z.object({
  title: z.string().min(5),
  priority: priorityEnum,
  due: z.coerce.date(),
  state: taskStatus,
});
type NewTask = z.infer<typeof newTaskSchema>;
export { newTaskSchema, NewTask };
