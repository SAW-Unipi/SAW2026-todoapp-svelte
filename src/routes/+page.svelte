<script lang="ts">
    import EditableText from "$lib/components/EditableText.svelte";
    import ListItem from "$lib/components/ListItem.svelte";
    import { listService } from "$lib/lists.svelte";
</script>

<h1>SAW TODO</h1>
<div class="container">
    <EditableText
        placeholder="Inserisci lista..."
        editing={true}
        inputClass="text-input"
        onNewText={(text) => listService.addList(text)}
    />
    {#each listService.data as list}
        <ListItem {list} />
    {/each}
</div>
