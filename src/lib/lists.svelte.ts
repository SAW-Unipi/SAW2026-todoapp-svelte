import { addDoc, collection, deleteDoc, doc, onSnapshot, query, updateDoc, where } from "firebase/firestore";
import { authService } from "./auth.svelte";
import { auth, db } from "./firebase";
import { onAuthStateChanged, type Unsubscribe } from "firebase/auth";

export interface Task {
    id: string;
    title: string;
    completed: boolean;
}

export interface List {
    userId: string;
    id: string;
    title: string;
    tasks: Task[];
}

class ListState {
    #data = $state<List[]>([]);
    #unsubscribe: Unsubscribe | undefined = undefined;
    get data() { return this.#data; }

    constructor() {

        onAuthStateChanged(auth, (user) => {
            if (!user) {
                this.#data = [];
                this.#unsubscribe && this.#unsubscribe();
                return
            }
            const q = query(collection(db, "lists"), where("userId", "==", authService.user?.uid));
            this.#unsubscribe = onSnapshot(q, (querySnapshot) => {
                if (!authService.user) {
                    this.#data = [];
                    return;
                }
                this.#data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as List));
            });
        });
    }

    async addList(title: string) {
        console.log('Adding list with title:', title);
        if (!authService.user) {
            console.error('No user authenticated, cannot add list');
            return;
        }
        const newList: Partial<List> = {
            userId: authService.user.uid,
            title,
            tasks: [],
        };

        await addDoc(collection(db, "lists"), newList);

    }

    async removeList(id: string) {
        await deleteDoc(doc(db, "lists", id));
    }

    async updateList(id: string, newList: Partial<List>) {
        const ref = doc(db, "lists", id);
        await updateDoc(ref, newList);
    }
}

export const listService = new ListState();

class TasksService {
    currentListId = $state<string | null>(null);
    currentList: List | undefined;

    constructor(private listService: ListState) {
        this.currentList = $derived(this.listService.data.find(l => l.id === this.currentListId));
    }

    setList(id: string) {
        this.currentListId = id;
    }

    addTask(title: string) {

        if (!this.currentList) return;
        const tasks = this.currentList.tasks || [];
        this.listService.updateList(this.currentList.id, { tasks: [...tasks, { id: crypto.randomUUID(), title, completed: false }] });
    }

    removeTask(taskId: string) {
        if (!this.currentList) return;
        const tasks = this.currentList.tasks || [];
        this.listService.updateList(this.currentList.id, { tasks: tasks.filter(task => task.id !== taskId) });
    }

    updateTask(taskId: string, data: Partial<Task>) {
        if (!this.currentList) return;
        const tasks = this.currentList.tasks || [];
        this.listService.updateList(this.currentList.id, { tasks: tasks.map(task => task.id === taskId ? { ...task, ...data } : task) });
    }
}

export const tasksService = new TasksService(listService);