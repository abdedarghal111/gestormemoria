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
                class="border rounded-md p-2 grid grid-cols-[1fr_auto_auto_auto] gap-x-4 gap-y-2 items-center transition-colors duration-500 {el.isWaiting ? 'border-black-700 text-black-400' : 'border-black-600 text-black-200'}"
                in:fly={{ x: -200, duration: 300 }}
                out:fly={{ x: 200, duration: 300 }}
                animate:flip={{ duration: 300 }}
            >
                <span class="font-bold">{el.pName}</span>
                <span class="transition-colors duration-500 {el.isWaiting ? 'text-black-500' : 'text-black-400'}">t0 = {el.whenIn}</span>
                <span class="transition-colors duration-500 {el.isWaiting ? 'text-black-500' : 'text-black-400'}">t = {el.timeIn}</span>
                <span class="transition-colors duration-500 {el.isWaiting ? 'text-orange-700' : 'text-orange'}">size = {el.reqMem} Bytes</span>

                <div class="col-span-full relative h-3">
                    <div class="absolute inset-x-0 top-[3px] h-1.5 bg-black-700 rounded-full overflow-hidden transition-opacity duration-500 {el.isWaiting ? 'opacity-0' : 'opacity-100'}">
                        <div
                            class="h-full bg-orange origin-left animate-fill"
                            style:animation-duration="{el.whenIn}s"
                            style:animation-play-state={el.animPlaying ? "running" : "paused"}
                        ></div>
                    </div>
                    <div class="absolute inset-0 text-xs leading-3 text-center text-black-400 transition-opacity duration-500 {el.isWaiting ? 'opacity-100' : 'opacity-0'}">en espera</div>
                </div>
            </div>
        {/each}
    </div>
</div>