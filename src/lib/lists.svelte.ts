
export interface Task {
    id: string;
    title: string;
    completed: boolean;
}

export interface List {
    id: string;
    title: string;
    tasks: Task[];
}

class ListState {
    #data = $state<List[]>([
        {
            id: '1',
            title: 'HTML',
            tasks: [
                {
                    id: 't-1',
                    title: 'Imparare i tag semantici',
                    completed: false,
                },
                {
                    id: 't-2',
                    title: 'Imparare a strutturare una pagina',
                    completed: true,
                },
            ],
        },
        {
            id: '2',
            title: 'CSS',
            tasks: [],
        },
        {
            id: '3',
            title: 'JavaScript',
            tasks: [],
        },
    ])

    get data() { return this.#data; }

    addList(title: string) {
        console.log('Adding list with title:', title);
        const newList: List = {
            id: crypto.randomUUID(),
            title,
            tasks: [],
        };
        this.#data.push(newList);
    }

    removeList(id: string) {
        this.#data = this.#data.filter(l => l.id !== id);
    }

    updateList(id: string, newList: Partial<List>) {
        this.#data = this.#data.map(l => l.id === id ? { ...l, ...newList } : l);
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