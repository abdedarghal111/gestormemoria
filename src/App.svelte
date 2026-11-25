<script lang="ts">
    import { fade } from "svelte/transition"
    import { filesystem } from "@neutralinojs/lib"
    import { type QueueProcessType, type VisualMemStatType, type MemLogType, type AlgorithmType, sleep, allocate, release, formatLog, TOTAL_MEM } from "./app"
    import MemoryLog from "./tabs/MemoryLog.tab.svelte"
    import MemoryMap from "./tabs/MemoryMap.tab.svelte"
    import Queue from "./tabs/Queue.tab.svelte"

    let { queueInput }: { queueInput: QueueProcessType[] } = $props()

    let queue = $state<QueueProcessType[]>([])
    const TIME_UNIT_MS = 1000

    let appStatus = $state<"start"|"simulating"|"ended">("start")
    let algorithm = $state<AlgorithmType>("best")
    let waitedCount = $state(0)
    let fileStatus = $state<"saved" | "overwritten">("saved")

    let currentMemList = $state<VisualMemStatType[]>([
        {id: 0, pName: "", whenIn: -1, whenOut: -1, memUsage: TOTAL_MEM, isOccupied: false}
    ])

    let screenshootCount = 0

    let historicalMemList = $state<MemLogType[]>([
        {
            screenshoot: screenshootCount++,
            t: 0,
            status:[
                {id: 1, pName: "", whenIn: -1, whenOut: -1, memUsage: TOTAL_MEM, isOccupied: false}
            ]
        }
    ])

    async function runSimulation(animated: boolean) {
        let pending = $state.snapshot(queue).sort((a, b) => a.whenIn - b.whenIn)
        let waiting: QueueProcessType[] = []
        let t = 0
        let nextBlockId = 1
        let waitedIds = new Set<number>()

        while (pending.length > 0 || waiting.length > 0 || currentMemList.some(m => m.isOccupied)) {
            // nearest event: next arrival or next release
            let nextIn = pending.length > 0 ? pending[0].whenIn : Infinity
            let nextOut = Math.min(Infinity, ...currentMemList.filter(m => m.isOccupied).map(m => m.whenOut))

            // wait until the event
            let nextT = Math.min(nextIn, nextOut)
            if (animated) {
                await sleep((nextT - t) * TIME_UNIT_MS)
            }
            t = nextT

            // run event (release wins ties)
            if (nextOut <= nextIn) {
                release(currentMemList, t)
            } else {
                waiting.push(pending.shift()!)
            }

            // fit waiting processes in order, stop at the first that doesn't fit
            while (waiting.length > 0) {
                if (!allocate(currentMemList, waiting[0], t, nextBlockId++, algorithm)) {
                    break
                }
                let placed = waiting.shift()!
                queue = queue.filter(p => p.id !== placed.id)
            }

            // mark the rest as waiting
            for (const p of queue) {
                if (waiting.some(w => w.id === p.id)) {
                    p.isWaiting = true
                    waitedIds.add(p.id)
                }
            }

            // log memory state
            historicalMemList.push({ screenshoot: screenshootCount++, t: t, status: $state.snapshot(currentMemList) })
        }

        // save result and show summary
        waitedCount = waitedIds.size
        await saveResult()
        if (animated) {
            await sleep(1000)
        }
        appStatus = "ended"
    }

    async function saveResult() {
        let exists = true
        try {
            await filesystem.getStats("particiones.txt")
        } catch {
            exists = false
        }
        await filesystem.writeFile("particiones.txt", formatLog($state.snapshot(historicalMemList)))
        fileStatus = exists ? "overwritten" : "saved"
    }
</script>

<main class="bg-black w-screen h-screen grid grid-cols-[1fr_1fr_2fr] grid-rows-[minmax(0,1fr)]">
    {#if appStatus === "start"}
        <div class="fixed inset-0 grid place-items-center bg-linear-to-br from-black-950 to-black-700" transition:fade={{ duration: 400 }}>
            <div class="w-fit bg-black-900 border border-black-600 text-black-200 rounded-md p-6 flex flex-col gap-4">
                <h1 class="text-xl font-bold text-white text-center">Gestor<span class="ml-1 px-1.5 rounded bg-orange text-black">memoria</span></h1>
                <p class="text-black-400">Data received from file:</p>

                <div class="max-h-64 overflow-y-auto scrollbar-none border border-black-600 rounded-md">
                    <table class="w-full text-left text-white">
                        <thead class="sticky top-0 bg-black-900 text-orange">
                            <tr>
                                <th class="px-3 py-1">Name</th>
                                <th class="px-3 py-1">Arrival</th>
                                <th class="px-3 py-1">Memory</th>
                                <th class="px-3 py-1">Duration</th>
                            </tr>
                        </thead>
                        <tbody>
                            {#each queueInput as p (p.id)}
                                <tr class="border-t border-black-600">
                                    <td class="px-3 py-1">{p.pName}</td>
                                    <td class="px-3 py-1">{p.whenIn}</td>
                                    <td class="px-3 py-1">{p.reqMem} B</td>
                                    <td class="px-3 py-1">{p.timeIn}</td>
                                </tr>
                            {/each}
                        </tbody>
                    </table>
                </div>

                <div class="flex items-center justify-center gap-2.5">
                    <span class="text-sm text-black-400">Algorithm</span>
                    <div class="flex gap-1.5">
                        <button
                            class="px-3.5 py-1.5 text-sm rounded-md border transition-colors duration-200 {algorithm === 'best' ? 'border-orange bg-orange/10 text-white' : 'border-black-600 text-black-300'}"
                            onclick={() => { algorithm = "best" }}
                        >Best fit</button>
                        <button
                            class="px-3.5 py-1.5 text-sm rounded-md border transition-colors duration-200 {algorithm === 'worst' ? 'border-orange bg-orange/10 text-white' : 'border-black-600 text-black-300'}"
                            onclick={() => { algorithm = "worst" }}
                        >Worst fit</button>
                    </div>
                </div>

                <div class="flex gap-4 justify-center">
                    <button
                        class="border border-orange bg-orange text-black rounded-md px-4 py-2 hover:bg-orange-400"
                        onclick={async () => {
                            appStatus = "simulating"

                            while(queueInput.length !== 0) {
                                await sleep(200)
                                queue.push(queueInput.shift()!)
                            }

                            await sleep(500)

                            queue.forEach((process) => {
                                process.animPlaying = true
                            })

                            await runSimulation(true)
                        }}
                    >
                        Start simulation
                    </button>
                    <button
                        class="border border-orange text-orange rounded-md px-4 py-2 hover:bg-orange hover:text-black"
                        onclick={async () => {
                            queue = [...queueInput]
                            await runSimulation(false)
                        }}
                    >
                        Save to file directly
                    </button>
                </div>
            </div>
        </div>
    {:else}
        <div class="col-span-full grid grid-cols-subgrid grid-rows-subgrid" in:fade={{ duration: 400 }}>
            {#if appStatus === "ended"}
                <div class="col-span-2 grid place-items-center" in:fade={{ duration: 400 }}>
                    <div class="w-fit bg-black-900 border border-black-600 rounded-md px-7 py-6 flex flex-col gap-4 text-center">
                        <h2 class="text-lg font-bold text-orange">Simulation finished</h2>
                        <p class="text-black-200">{waitedCount} {waitedCount === 1 ? "process" : "processes"} had to wait</p>
                        <p class="text-sm text-black-400">particiones.txt {fileStatus}</p>
                    </div>
                </div>
            {:else}
                <Queue bind:queue={queue}/>
                <MemoryMap bind:currentMem={currentMemList}/>
            {/if}
            <MemoryLog bind:memHistory={historicalMemList}/>
        </div>
    {/if}
</main>
