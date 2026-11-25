<script lang="ts">
    import type { VisualMemStatType } from "../app"
    import { fade } from "svelte/transition"
    import { cubicOut } from "svelte/easing"

    let { currentMem = $bindable() }: { currentMem: VisualMemStatType[] } = $props()

    function grow(node: HTMLElement, { size, duration = 300 }: { size: number; duration?: number }) {
        return {
            duration,
            easing: cubicOut,
            css: (t: number) => `
                flex-grow: ${t * size};
                opacity: ${t};
            `,
        }
    }
</script>

<div class="border-x-4 border-dashed border-black-200/50 p-2 flex flex-col">
    <h2 class="textTittle">Memory Map</h2>

    <div class="verticalSeparator"></div>

    <div class="flex-1 m-4 border-2 border-orange rounded-md flex flex-col gap-px p-1">
        {#each currentMem as memCel(memCel.id)}
            <div
                class="relative overflow-hidden grid place-items-center border text-white rounded-md basis-0 min-h-0 transition-[flex-grow,background-color,border-color] duration-300 {memCel.isOccupied ? 'bg-orange-950 border-orange' : 'bg-black-800/40 border-black-600'}"
                style:flex-grow={memCel.memUsage}
                transition:grow|global={{ size: memCel.memUsage }}
            >
                {#if memCel.isOccupied}
                    <div class="absolute inset-0 bg-orange-900 origin-left animate-fill"
                        style:animation-duration="{memCel.whenOut - memCel.whenIn}s"
                        out:fade={{ duration: 300 }}
                    ></div>
                {/if}

                <div class="relative flex items-baseline gap-3">
                    <span class="font-medium">{memCel.isOccupied ? memCel.pName : "Free"}</span>
                    <span class="text-sm opacity-75">{memCel.memUsage} Bytes</span>
                    {#if memCel.isOccupied}
                        <span class="text-sm opacity-75">t = {memCel.whenOut - memCel.whenIn}</span>
                    {/if}
                </div>
            </div>
        {/each}
    </div>
</div>