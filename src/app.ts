export type QueueProcessType = {
    id: number
    pName: string
    whenIn: number
    reqMem: number
    timeIn: number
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
    status: VisualMemStatType[]
}