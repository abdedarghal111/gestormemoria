<script lang="ts">
    import { fade, fly, slide, scale, blur } from "svelte/transition"
    import { flip } from "svelte/animate"
    import { type MemLogType } from "../app"

    let { memHistory = $bindable() }: { memHistory: MemLogType[] } = $props()
</script>

<div class="p-2">
    <h2 class="textTittle">Memory Log</h2>
    
    <div class="verticalSeparator"></div>  
    
    <div class="m-4 flex flex-col gap-4">
        {#each memHistory as el(el.screenshoot)}
            <div
                class="border border-black-600 text-black-200 rounded-md p-2 grid grid-cols-1 grid-rows-2"
                in:fly={{ x: 200, duration: 300 }}
                out:fly={{ x: 200, duration: 300 }}
                animate:flip={{ duration: 300 }}
            >
                <span class="col-start-1 row-start-1 font-bold">Status {el.screenshoot}</span>

                <div class="col-start-1 text-black-700  row-start-2 flex">
                    {#each el.status as memCel(memCel.id)}
                        {#if memCel.isOccupied}
                            <div 
                                class="bg-green-400 p-2 m-2"
                                style:flex-grow={memCel.memUsage}
                            >
                                {memCel.pName}
                                {memCel.memUsage} Bytes
                            </div>
                        {:else}
                            <div 
                                class="bg-green-200 p-2 m-2"
                                style:flex-grow={memCel.memUsage}
                            >
                                "Free"
                                {memCel.memUsage} Bytes
                            </div>
                        {/if}
                    {/each}
                </div>
            </div>
        {/each}
    </div>
</div>