import { mount } from 'svelte'
import { init, filesystem, app as neuApp } from '@neutralinojs/lib'
import './app.css'
import App from './App.svelte'
import { parseQueue, type QueueProcessType } from './app'

init()

declare const NL_ARGS: string[]

// get last argument
const path = NL_ARGS.slice(1).findLast(a => !a.startsWith('--'))!
let fileText = ''

// check if is a file
try {
    if ((await filesystem.getStats(path)).isFile) {
        fileText = await filesystem.readFile(path)
    }
} catch (err: any) {
    console.error(err.code === 'NE_FS_NOPATHE' ? `The path "${path}" doesn't exists!` : err.message)
    await neuApp.exit(1)
}

// check if it has text
if (fileText.trim() == '') {
    console.error(`The input file is empty!`)
    await neuApp.exit(1)
}

// parse the file
let queue: QueueProcessType[] = []

try {
    queue = parseQueue(fileText)
} catch (err: any) {
    console.error(err.message)
    await neuApp.exit(1)
}

// mount the app with the information
const app = mount(App, {
    target: document.getElementById('app')!,
    props: { queueInput: queue },
})

export default app
