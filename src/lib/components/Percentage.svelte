<script lang="ts">
    let { percentage = 0 } = $props();
    let precisionPercentage = $derived(percentage.toFixed(2));
</script>

<div class="bar">
    <span
        class="percentage"
        data-value={precisionPercentage + "%"}
        style="width: {precisionPercentage}%"
    >
        <span class="tooltip">{precisionPercentage}%</span>
    </span>
</div>
