<script lang="ts">
    import type { QueueProcessType, VisualMemStatType, MemLogType } from "./app"
    import MemoryLog from "./tabs/MemoryLog.tab.svelte"
    import MemoryMap from "./tabs/MemoryMap.tab.svelte"
    import Queue from "./tabs/Queue.tab.svelte"

    let queue = $state<QueueProcessType[]>([
        { id: 1, pName: "P1", whenIn: 3, reqMem: 100, timeIn: 10 },
        { id: 2, pName: "P2", whenIn: 5, reqMem: 250, timeIn: 4 },
        { id: 3, pName: "P3", whenIn: 8, reqMem: 60, timeIn: 7 },
    ])

    const MIN_ASIGNATION_UNIT = 100
    const TOTAL_MEM = 2000

    let currentMemList = $state<VisualMemStatType[]>([
        {id: 1, pName: "", whenIn: -1, whenOut: -1, memUsage: TOTAL_MEM/2, isOccupied: false},
        {id: 2, pName: "App 1", whenIn: -1, whenOut: -1, memUsage: TOTAL_MEM/2, isOccupied: true}
    ])

    let historicalMemList = $state<MemLogType[]>([
        {
            screenshoot: 1, 
            status:[
                {id: 1, pName: "", whenIn: -1, whenOut: -1, memUsage: TOTAL_MEM, isOccupied: false}
            ]
        },
        {
            screenshoot: 2,
            status: [
                {id: 1, pName: "", whenIn: -1, whenOut: -1, memUsage: TOTAL_MEM/2, isOccupied: false},
                {id: 2, pName: "App 1", whenIn: -1, whenOut: -1, memUsage: TOTAL_MEM/2, isOccupied: true}
            ]
        }
    ])

    let popedElement: QueueProcessType|undefined
    let popedElement2: VisualMemStatType|undefined
    let popedElement3: MemLogType|undefined

    setInterval(() => {
        if (popedElement !== undefined) {
            queue.unshift(popedElement!)
            popedElement = undefined

            currentMemList.unshift(popedElement2!)
            popedElement2 = undefined

            historicalMemList.unshift(popedElement3!)
            popedElement3 = undefined
        } else {
            popedElement = queue.shift()
            popedElement2 = currentMemList.shift()
            popedElement3 = historicalMemList.shift()
        }
    }, 2000);
</script>

<main class="bg-black w-screen h-screen grid grid-cols-[1fr_1fr_1fr]">
    <Queue bind:queue={queue}/>
    <MemoryMap bind:currentMem={currentMemList}/>
    <MemoryLog bind:memHistory={historicalMemList}/>
</main>
