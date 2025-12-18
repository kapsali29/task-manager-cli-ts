import { Command } from "commander";
import { addTask } from "./cli/commands/add";
import { listTasks } from "./cli/commands/list";
import { ClearTasks } from "./cli/commands/clear";
import { GetTask } from "./cli/commands/get";
import { UpdateTask } from "./cli/commands/update";

const program = new Command();
program.name("task").description("CLI to record tasks in TS").version("0.0.1");

addTask(program);
listTasks(program);
ClearTasks(program);
GetTask(program);
UpdateTask(program);
program.parse(process.argv);
