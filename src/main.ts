import { mount } from 'svelte'
import { init } from '@neutralinojs/lib'
import './app.css'
import App from './App.svelte'

init()

const app = mount(App, {
  target: document.getElementById('app')!,
})

export default app
