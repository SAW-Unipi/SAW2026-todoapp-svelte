<script lang="ts">
    interface Props {
        value?: string;
        inputClass?: string;
        textClass?: string;
        placeholder?: string;
        editing?: boolean;
        onNewText?: (text: string) => void;
        onCancel?: () => void;
    }

    let {
        editing = false,
        value = "",
        inputClass = "",
        textClass = "title",
        placeholder = "Inserisci testo...",
        onNewText = () => {},
        onCancel = () => {},
    }: Props = $props();

    let inputText = $state(value);
    $effect(() => {
        inputText = value;
    });


    function onkeyup(e: KeyboardEvent) {
        if (e.key === "Enter") {
            if (inputText.length === 0) {
                return;
            }
            onNewText(inputText);
            inputText = "";
            return;
        }

        if (e.key === "Escape") {
            inputText = value;
            onCancel();
            return;
        }
    }
</script>

{#if editing}
    <input
        class={inputClass}
        type="text"
        style="width: 100%"
        {placeholder}
        bind:value={inputText}
        {onkeyup}
    />
{:else}
    <span class={textClass}>{value}</span>
{/if}
