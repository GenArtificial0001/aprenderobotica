# Código corregido

Es igual a la versión final de [Francogamez001/Controlador_Led](https://github.com/Francogamez001/Controlador_Led), salvo `boot.py`, que suma dos mejoras opcionales.

## Errores que se arreglaron en el repo original

| Antes | Arreglo |
|---|---|
| El servidor buscaba `index.html` y el archivo era `page.html` | Se renombró a `index.html` |
| El HTML pedía `scripts.js` y la ruta era `/script.js` | Archivo y HTML usan `script.js` |
| `BASE_URL` no estaba declarada | El `fetch` va directo a `"/update"` |
| `/update` no aceptaba POST | `methods=["POST"]` |
| `/update` no guardaba los colores | `request.json` y `colores[0..2]` |
| `actualizar_ciclo()` nunca se llamaba y `app.run()` bloqueaba | `ciclo()` y `main()` con `asyncio` |
| El cartel siempre decía "desconectado" | `mostrarConexion()` en `script.js` |

## Mejoras opcionales en `boot.py`

- Tiempo límite de 15 segundos en la conexión WiFi.
- `esp.osdebug(None)` para dejar los mensajes del sistema al mínimo.
