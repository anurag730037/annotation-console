import { Task } from "@/types/task";
import { IDBPDatabase, openDB } from "idb";

let dbPromise: Promise<IDBPDatabase<any>> | null = null;


function getDB() {
    ///only run in browser
    if (typeof window === "undefined") {
        return null;
    }

    if (!dbPromise) {
        dbPromise = openDB("annotation-db", 1, {
            upgrade(db) {
                if (!db.objectStoreNames.contains("tasks")) {
                    db.createObjectStore("tasks", { keyPath: "id" })
                }
            }
        })
    }

    return dbPromise
}

export async function saveTasks(tasks: Task[]) {
    const db = await getDB();

    if (!db) return;

    const tx = db.transaction("tasks", "readwrite");

    for (const task of tasks) {
        tx.store.put(task)
    }

    await tx.done;
}

export async function getTasks(): Promise<Task[]> {

    const db = await getDB();
    if (!db) return [];
    return db.getAll("tasks")
}