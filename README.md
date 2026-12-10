# gestormemoria

- [Casos límite](#casos-límite)
- [Tecnologías](#tecnologías)
- [Cómo ejecutar](#cómo-ejecutar)
- [Galería](#galería)

![Simulación de ejemplo con mejor hueco](.github/images/demo.gif)

Este repositorio es un trabajo universitario de segundo año. Consiste en un simulador de gestión de memoria llamado **gestormemoria**. La práctica pide:

- Simular particiones dinámicas con dos algoritmos a elegir desde un menú: **peor hueco** y **mejor hueco**.
- Leer un archivo de entrada con una línea por proceso: `<Proceso> <Instante_llegada> <Memoria_requerida> <Tiempo_de_ejecución>`.
- Usar 2000 de memoria total y una unidad de asignación mínima de 100.
- Guardar el estado de la memoria en `particiones.txt` cada vez que entra o sale un proceso.

El programa usa tecnologías web para funcionar y muestra los datos de forma animada y bastante clara. Está pensado para ser didáctico.

## Casos límite

En algunos casos límite se ha decidido hacer una cosa u otra según el caso:

- Si los datos están mal formados, el programa se detiene con un error. Esto incluye los procesos que piden más memoria de la permitida (2000).
- Si un proceso pide menos de 100 de memoria, se le asignan 100.
- Si un proceso no cabe, se queda en una cola esperando a que haya espacio disponible.

## Tecnologías

Se han usado tecnologías web: [Svelte](https://svelte.dev/) como framework junto con [Tailwind](https://tailwindcss.com/). Para el binario portable se ha optado por [Neutralino](https://neutralino.js.org/), por el tamaño del binario resultante. Si se necesita una alternativa más fiable, también se puede usar [Electron](https://www.electronjs.org/).

## Cómo ejecutar

Hace falta tener instalado:

- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/)
- El web view de tu sistema operativo:
  - Windows: [WebView2](https://developer.microsoft.com/microsoft-edge/webview2/) (ya viene en Windows 11)
  - Linux: [WebKitGTK](https://webkitgtk.org/) (paquete `webkit2gtk` o `libwebkit2gtk-4.1`, según la distribución)
  - macOS: WebKit ya viene con el sistema, no hay que instalar nada

Después basta con instalar y compilar:

```bash
pnpm install
```

```bash
pnpm build
```

Los binarios quedan en `dist/gestormemoria/`, uno por plataforma (`gestormemoria-linux_x64`, `gestormemoria-win_x64.exe`, `gestormemoria-mac_universal`…), junto a `resources.neu`, que tiene que estar en la misma carpeta que el binario.

Para ejecutarlo con el archivo de ejemplo `testMemo.txt`:

```bash
./dist/gestormemoria/gestormemoria-linux_x64 testMemo.txt
```

## Galería

Pantalla de inicio con los procesos leídos del fichero y el menú para elegir el algoritmo:

![Pantalla de inicio](.github/images/inicio.png)

Inicio de la simulación, con la cola, el mapa de memoria y el historial:

![Inicio de la simulación](.github/images/simulacion.png)

Mismo instante con mejor hueco (izquierda) y peor hueco (derecha). Con peor hueco, F se queda esperando aunque haya memoria libre en total:

![Mejor hueco y peor hueco](.github/images/mejor_vs_peor.png)

Fin de la simulación:

![Fin de la simulación](.github/images/fin.png)
