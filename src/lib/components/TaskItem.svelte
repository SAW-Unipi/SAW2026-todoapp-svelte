<script lang="ts">
    import { tasksService, type Task } from "$lib/lists.svelte";
    import EditableText from "./EditableText.svelte";

    let { task }: { task: Task } = $props();
    let editing = $state(false);
</script>

<div class="item">
    <div ondblclick={() => (editing = true)} role="button" tabindex="0">
        <input
            type="checkbox"
            checked={task.completed}
            onchange={() =>
                tasksService.updateTask(task.id, {
                    completed: !task.completed,
                })}
        />
        <EditableText
            {editing}
            textClass={task.completed ? "completed" : ""}
            inputClass="text-input"
            value={task.title}
            onCancel={() => (editing = false)}
            onNewText={(title) => {
                tasksService.updateTask(task.id, { title });
                editing = false;
            }}
        />

        <button onclick={() => tasksService.removeTask(task.id)}>&times;</button
        >
    </div>
</div>
