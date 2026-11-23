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
                class="border border-black-600 text-black-200 rounded-md p-2 grid grid-cols-[1fr_auto_auto_auto] gap-x-4 gap-y-2 items-center"
                in:fly={{ x: -200, duration: 300 }}
                out:fly={{ x: 200, duration: 300 }}
                animate:flip={{ duration: 300 }}
            >
                <span class="font-bold">{el.pName}</span>
                <span class="text-black-400">t0 = {el.whenIn}</span>
                <span class="text-black-400">t = {el.timeIn}</span>
                <span class="text-orange">size = {el.reqMem} Bytes</span>

                <div class="col-span-full h-1.5 bg-black-700 rounded-full overflow-hidden">
                    <div
                        class="h-full bg-orange origin-left animate-fill"
                        style:animation-duration="{el.whenIn}s"
                        style:animation-play-state={el.animPlaying ? "running" : "paused"}
                    ></div>
                </div>
            </div>
        {/each}
    </div>
</div>