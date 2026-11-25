export const TOTAL_MEM = 2000
export const MIN_ASIGNATION_UNIT = 100

export type AlgorithmType = "best" | "worst"

export type QueueProcessType = {
    id: number
    pName: string
    whenIn: number
    reqMem: number
    timeIn: number
    animPlaying: boolean
    isWaiting: boolean
}

export type VisualMemStatType = {
    id: number
    pName: string
    whenIn: number
    memUsage: number
    whenOut: number
    isOccupied: boolean
}

export type MemLogType = {
    screenshoot: number
    t: number
    status: VisualMemStatType[]
}

// turn text into data
export function parseQueue(text: string): QueueProcessType[] {
    // start outputData
    let outQueueProcess: QueueProcessType[] = []

    // separate jump lines
    let lines = text.trim().split("\n")

    // loop throught every line
    for (let i = 0; i < lines.length; i++) {
        // separate between spaces the strings
        let fields = lines[i].trim().split(/\s+/)

        // check if is correct (4 words only, the string and 3 numbers)
        if (fields.length !== 4) {
            throw new Error(`Line ${i + 1}: expected 4 fields (name whenIn reqMem timeIn) but got ${fields.length}`)
        }

        // fill the values
        let pName = fields[0]
        let whenIn = Number(fields[1])
        let reqMem = Number(fields[2])
        let timeIn = Number(fields[3])

        // check that numbers are correct
        if (isNaN(whenIn) || isNaN(reqMem) || isNaN(timeIn)) {
            throw new Error(`Line ${i + 1}: <Arrival_Time>, <Required_Memory> and <Execution_Time> must be numbers`)
        }

        // check memory limits
        if (reqMem <= 0 || reqMem > TOTAL_MEM) {
            throw new Error(`Line ${i + 1}: <Required_Memory> must be between 1 and ${TOTAL_MEM}`)
        }

        outQueueProcess.push({
            id: i + 1,
            pName: pName,
            whenIn: whenIn,
            reqMem: reqMem,
            timeIn: timeIn,
            animPlaying: false,
            isWaiting: false
        })
    }

    return outQueueProcess
}

// sleep function
export function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
}

// find free block index (best = smallest that fits, worst = biggest), -1 if none
export function findFree(mem: VisualMemStatType[], size: number, algorithm: AlgorithmType): number {
    let found = -1
    for (let i = 0; i < mem.length; i++) {
        if (mem[i].isOccupied || mem[i].memUsage < size) {
            continue
        }
        if (found === -1) {
            found = i
        } else if (algorithm === "best" && mem[i].memUsage < mem[found].memUsage) {
            found = i
        } else if (algorithm === "worst" && mem[i].memUsage > mem[found].memUsage) {
            found = i
        }
    }
    return found
}

// put process in memory, false if it doesn't fit
export function allocate(mem: VisualMemStatType[], process: QueueProcessType, t: number, id: number, algorithm: AlgorithmType): boolean {
    let size = Math.max(process.reqMem, MIN_ASIGNATION_UNIT)
    let i = findFree(mem, size, algorithm)
    if (i === -1) {
        return false
    }

    // shrink free block and insert occupied one before it
    let occupied = { id: id, pName: process.pName, whenIn: t, whenOut: t + process.timeIn, memUsage: size, isOccupied: true }
    if (mem[i].memUsage > size) {
        mem[i].memUsage -= size
        mem.splice(i, 0, occupied)
    } else {
        mem[i] = occupied
    }
    return true
}

// free the block that ends at t and merge with free neighbours
export function release(mem: VisualMemStatType[], t: number): void {
    let i = mem.findIndex(m => m.isOccupied && m.whenOut === t)
    mem[i] = { ...mem[i], pName: "", whenIn: -1, whenOut: -1, isOccupied: false }

    if (i + 1 < mem.length && !mem[i + 1].isOccupied) {
        mem[i].memUsage += mem[i + 1].memUsage
        mem.splice(i + 1, 1)
    }
    if (i > 0 && !mem[i - 1].isOccupied) {
        mem[i - 1].memUsage += mem[i].memUsage
        mem.splice(i, 1)
    }
}

// turn memory log into particiones.txt text
export function formatLog(history: MemLogType[]): string {
    let lines: string[] = []
    for (const entry of history) {
        let address = 0
        let parts: string[] = []
        for (const block of entry.status) {
            let name = block.isOccupied ? block.pName : "hueco"
            parts.push(`[${address} ${name} ${block.memUsage}]`)
            address += block.memUsage
        }
        lines.push(`${entry.t} ${parts.join(" ")}`)
    }
    return lines.join("\n") + "\n"
}
