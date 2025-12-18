import fs from "fs/promises";
import { NewTask } from "./domain";

const dataPath = "src/data/tasks.json";

async function readTaskData(): Promise<Array<NewTask>> {
  const data = await fs.readFile(dataPath, "utf-8");
  const tasks = JSON.parse(data);
  return tasks;
}

async function writeTaskData(task: NewTask) {
  const tasks = await readTaskData();
  tasks.push(task);
  await fs.writeFile(dataPath, JSON.stringify(tasks));
}

async function get(title: string): Promise<NewTask | undefined> {
  const tasks = await readTaskData();
  const thisTask = tasks.find((obj) => obj.title === title);
  return thisTask;
}

async function store(task: NewTask) {
  const thisTask = await get(task.title);
  if (thisTask === undefined) {
    writeTaskData(task);
    console.log(`task: ${task.title} inserted successfully`);
  } else {
    throw new Error(`task: ${task.title} already exists`);
  }
}

async function clear() {
  await fs.writeFile(dataPath, JSON.stringify([]));
}

async function updateTask(updatedTask: NewTask) {
  const tasks = await readTaskData();
  const updates = tasks.map((task) =>
    task.title == updatedTask.title ? updatedTask : task,
  );
  await fs.writeFile(dataPath, JSON.stringify(updates));
}

export { store, get, readTaskData, clear, updateTask };
