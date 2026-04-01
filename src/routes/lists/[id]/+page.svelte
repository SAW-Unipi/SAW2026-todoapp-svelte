<script lang="ts">
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import BackButton from "$lib/components/BackButton.svelte";
    import EditableText from "$lib/components/EditableText.svelte";
    import TaskItem from "$lib/components/TaskItem.svelte";
    import { tasksService } from "$lib/lists.svelte";

    let id = $derived(page.params.id);
    let tasks = $derived(tasksService.currentList?.tasks || []);
    let listTitle = $derived(tasksService.currentList?.title || "");

    $effect(() => {
        if (id) {
            tasksService.setList(id);
        }
    });
</script>

<header>
    <h1>SAW TODO</h1>
    <h2>{listTitle}</h2>
    <button class="btn" onclick={() => goto("/")}>
        <BackButton />
    </button>
</header>
<div class="container">
    <EditableText
        editing={true}
        inputClass="text-input"
        placeholder="Inserisci todo..."
        onNewText={(title) => tasksService.addTask(title)}
    />

    <section class="todos">
        <ul>
            {#each tasks as task}
                <li><TaskItem {task} /></li>
            {/each}
        </ul>
    </section>
</div>
