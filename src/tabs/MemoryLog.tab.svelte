<script lang="ts">
    import { fade, fly, slide, scale, blur } from "svelte/transition"
    import { flip } from "svelte/animate"
    import { type MemLogType } from "../app"

    let { memHistory = $bindable() }: { memHistory: MemLogType[] } = $props()
</script>

<div class="p-2 overflow-hidden flex flex-col">
    <h2 class="textTittle">Memory Log</h2>
    
    <div class="verticalSeparator"></div>  
    
    <div class="m-4 min-h-0 overflow-y-auto scrollbar-none flex flex-col">
        {#each [...memHistory].reverse() as el(el.screenshoot)}
            <div
                class="pt-1.5 pb-2 border-b border-black-700 text-white"
                in:fly={{ x: 200, duration: 300 }}
                out:fly={{ x: 200, duration: 300 }}
                animate:flip={{ duration: 300 }}
            >
                <div class="flex items-baseline gap-2 mb-1">
                    <span class="font-medium text-sm">#{el.screenshoot}</span>
                    <span class="text-xs text-black-400">t = {el.t}</span>
                </div>

                <div class="flex gap-0.5 h-6">
                    {#each el.status as memCel(memCel.id)}
                        {#if memCel.isOccupied}
                            <div
                                class="grid place-items-center basis-0 min-w-0 overflow-hidden whitespace-nowrap text-xs rounded bg-orange-950 border border-orange"
                                style:flex-grow={memCel.memUsage}
                            >
                                {memCel.pName}
                            </div>
                        {:else}
                            <div
                                class="basis-0 min-w-0 rounded bg-black-800/40 border border-black-600"
                                style:flex-grow={memCel.memUsage}
                            ></div>
                        {/if}
                    {/each}
                </div>
            </div>
        {/each}
    </div>
</div>