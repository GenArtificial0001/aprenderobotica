# Código corregido

Parte de la versión actual de [Francogamez001/Controlador_Led](https://github.com/Francogamez001/Controlador_Led), que ya tiene 4 errores arreglados, y suma solo lo que faltaba.

## Lo que ya estaba arreglado en el repo original

- `page.html` se renombró a `index.html`, así que la ruta `/` lo encuentra.
- `script.js` coincide con la ruta `/script.js` del servidor.
- `BASE_URL` está declarada en `script.js`.
- `/update` acepta POST y guarda los colores en la lista `colores`.

## Lo que se arregla acá

| Archivo | Cambio | Por qué |
|---|---|---|
| `index.html` línea 9 | `scripts.js` → `script.js` | El HTML seguía pidiendo el nombre viejo: el JS no cargaba (404). |
| `main.py` | `ciclo()` y `main()` con `asyncio` en lugar de `app.run()` | `actualizar_ciclo()` nunca se llamaba y `app.run()` bloqueaba: el LED no cambiaba. Ahora el ciclo corre en paralelo con el servidor y el LED arranca con el primer color. |
| `script.js` | `mostrarConexion()` | El cartel pasa a "ESP32 conectado" cuando la placa contesta. |
| `boot.py` | Tiempo límite de 15 s en la conexión | Si la red no existe, ya no queda colgado para siempre. |
| `boot.py` | `esp.osdebug(None)` | Con `0` se activan los mensajes del sistema; con `None` quedan al mínimo. |
| `boot.py` | Contraseña de ejemplo | La real no se sube a GitHub: escribila solo en la copia que va a la placa. |

`style.css` no cambia.

## Para probarlo en la placa

1. Copiar `boot.py`, `main.py`, `index.html`, `script.js` y `style.css` al ESP32, junto con Microdot.
2. En `boot.py`, poner la contraseña real del WiFi.
3. Reiniciar la placa, mirar la IP que imprime y abrirla en el navegador del celular.

`main.py` usa `app.start_server()`, que es de Microdot 2.
