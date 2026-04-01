<script lang="ts">
    import { listService, type List } from "$lib/lists.svelte";
    import DeleteListButton from "./DeleteListButton.svelte";
    import EditableText from "./EditableText.svelte";
    import EditButton from "./EditButton.svelte";
    import OpenListButton from "./OpenListButton.svelte";
    import Percentage from "./Percentage.svelte";
    import { goto } from "$app/navigation";

    let { list }: { list: List } = $props();
    const completedItems = $derived(
        list.tasks.filter((item) => item.completed).length,
    );
    const totalItems = $derived(list.tasks.length);
    const percentage = $derived(
        totalItems === 0 ? 0 : (completedItems / totalItems) * 100,
    );
    let editing = $state(false);
</script>

<div class="list">
    <div class="list-title">
        <EditableText
            value={list.title}
            {editing}
            textClass="title"
            inputClass="text-input"
            onNewText={(title) => {
                listService.updateList(list.id, { title });
                editing = false;
            }}
            onCancel={() => (editing = false)}
        />
        <div>
            {#if !editing}
                <button onclick={() => (editing = true)} class="btn">
                    <EditButton />
                </button>
            {/if}
            <button onclick={() => goto(`/lists/${list.id}`)} class="btn">
                <OpenListButton />
            </button>
            <button onclick={() => listService.removeList(list.id)} class="btn">
                <DeleteListButton />
            </button>
        </div>
    </div>

    <Percentage {percentage} />
</div>
