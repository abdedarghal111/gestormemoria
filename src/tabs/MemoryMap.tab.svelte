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
                    class="relative overflow-hidden grid place-items-center bg-orange-950 border border-orange text-white rounded-md p-2 m-2 basis-0 min-h-0 transition-[flex-grow] duration-300"
                    style:flex-grow={memCel.memUsage}
                    transition:grow|global={{ size: memCel.memUsage }}
                >
                    <div class="absolute inset-0 bg-orange-900 origin-left animate-fill"
                        style:animation-duration="{memCel.whenOut - memCel.whenIn}s"
                    ></div>

                    <div class="relative flex items-baseline gap-3">
                        <span class="font-medium">{memCel.pName}</span>
                        <span class="text-sm opacity-75">{memCel.memUsage} Bytes</span>
                        <span class="text-sm opacity-75">t = {memCel.whenOut - memCel.whenIn}</span>
                    </div>
                </div>
            {:else}
                <div 
                    class="grid place-items-center bg-black-800/40 border border-black-600 text-white rounded-md p-2 m-2 basis-0 min-h-0 transition-[flex-grow] duration-300"
                    style:flex-grow={memCel.memUsage}
                    transition:grow|global={{ size: memCel.memUsage }}
                >
                    <div class="flex items-baseline gap-3">
                        <span class="font-medium">Free</span>
                        <span class="text-sm opacity-75">{memCel.memUsage} Bytes</span>
                    </div>
                </div>
            {/if}
        {/each}
    </div>
</div>