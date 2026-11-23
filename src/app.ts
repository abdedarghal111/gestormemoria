export type QueueProcessType = {
    id: number
    pName: string
    whenIn: number
    reqMem: number
    timeIn: number
    animPlaying: boolean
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

        outQueueProcess.push({
            id: i + 1,
            pName: pName,
            whenIn: whenIn,
            reqMem: reqMem,
            timeIn: timeIn,
            animPlaying: false
        })
    }

    return outQueueProcess
}

// sleep function
export function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
}