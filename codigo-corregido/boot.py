import network
import esp
import gc
import time

esp.osdebug(None)  # None = mensajes del sistema al mínimo
gc.collect()

ssid = "AcademiasIndetec"
password = "PONER_LA_CONTRASEÑA"  # no subir la contraseña real a GitHub

wlan = network.WLAN(network.STA_IF)
wlan.active(True)

print(f'Conectando a {ssid}')
wlan.connect(ssid, password)
inicio = time.ticks_ms()
while not wlan.isconnected():
    if time.ticks_diff(time.ticks_ms(), inicio) > 15000:  # 15 segundos
        break
    time.sleep_ms(200)

if wlan.isconnected():
    print(f'Conexion exitosa.\nIP: {wlan.ifconfig()[0]}')
else:
    print('No se pudo conectar al WiFi')
