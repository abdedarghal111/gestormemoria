<script lang="ts">
    import { fade, fly, slide, scale, blur } from "svelte/transition"
    import { flip } from "svelte/animate"
    import { type QueueProcessType } from "../app"

    let { queue = $bindable() }: { queue: QueueProcessType[] } = $props()
</script>

<div class="p-2">
    <h2 class="textTittle">Queue</h2>

    <div class="verticalSeparator"></div>

    <div class="m-4 flex flex-col gap-4">
        {#each queue as el(el.id)}
            <div
                class="border border-black-600 text-black-200 rounded-md p-2 grid grid-cols-2 grid-rows-2"
                in:fly={{ x: 200, duration: 300 }}
                out:fly={{ x: 200, duration: 300 }}
                animate:flip={{ duration: 300 }}
            >
                <span class="col-start-1 row-start-1 font-bold">{el.pName}</span>
                <div class="col-start-1 row-start-2">
                    <span>{el.reqMem}</span>
                    <span>{el.whenIn}</span>
                </div>
                <span class="col-start-2 row-span-2">{el.timeIn}</span>
            </div>
        {/each}
    </div>
</div>