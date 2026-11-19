<script lang="ts">
    import type { VisualMemStatType } from "../app"
    import { cubicOut } from "svelte/easing"

    let { currentMem = $bindable() }: { currentMem: VisualMemStatType[] } = $props()

    function grow(node: HTMLElement, { size, duration = 300 }: { size: number; duration?: number }) {
        return {
            duration,
            easing: cubicOut,
            css: (t: number) => `
                flex-grow: ${t * size};
                opacity: ${t};
                padding-top: ${t * 0.5}rem;
                padding-bottom: ${t * 0.5}rem;
            `,
        }
    }
</script>

<div class="border-x-4 border-dashed border-black-200/50 p-2 flex flex-col">
    <h2 class="textTittle">Memory Map</h2>

    <div class="verticalSeparator"></div>

    <div class="flex-1 m-4 border-2 border-orange rounded-md flex flex-col">
        {#each currentMem as memCel(memCel.id)}
            {#if memCel.isOccupied}    
                <div 
                    class="bg-green-400 p-2 m-2 basis-0 min-h-0 transition-[flex-grow] duration-300"
                    style:flex-grow={memCel.memUsage}
                    transition:grow|global={{ size: memCel.memUsage }}
                >
                    {memCel.pName}
                    {memCel.memUsage} Bytes
                </div>
            {:else}
                <div 
                    class="bg-green-200 p-2 m-2 basis-0 min-h-0 transition-[flex-grow] duration-300"
                    style:flex-grow={memCel.memUsage}
                    transition:grow|global={{ size: memCel.memUsage }}
                >
                    "Free"
                    {memCel.memUsage} Bytes
                </div>
            {/if}
        {/each}
    </div>
</div>