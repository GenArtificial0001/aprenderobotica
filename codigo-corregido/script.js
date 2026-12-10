const colorInputs = [
	document.querySelector("#color-1"),
	document.querySelector("#color-2"),
	document.querySelector("#color-3"),
];

const estado = document.querySelector("#connection-status");
const etiqueta = document.querySelector("#connection-label");

function mostrarConexion(conectado) {
	estado?.classList.toggle("conectado", conectado);
	if (etiqueta) etiqueta.textContent = conectado ? "ESP32 conectado" : "ESP32 desconectado";
}

function aplicarColoresEnInputs(colores) {
	if (!Array.isArray(colores)) return;
	colores.slice(0, 3).forEach((hex, idx) => {
		if (colorInputs[idx] && typeof hex === "string") {
			colorInputs[idx].value = hex;
		}
	});
}

async function enviarColores() {
	const payload = {	
		color1: colorInputs[0]?.value,
		color2: colorInputs[1]?.value,
		color3: colorInputs[2]?.value,
	};

	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), 2000);
    const BASE_URL = "";
	try {
		const res = await fetch(`${BASE_URL}/update`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
			signal: controller.signal,
		});
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		mostrarConexion(true);
	} catch (_) {
		mostrarConexion(false);
		console.error("Not connected");
	} finally {
		clearTimeout(timer);
	}
}

colorInputs.forEach((input) => {
	if (!input) return;
	// "change" envía el color al soltar el selector o elegirlo
	input.addEventListener("change", enviarColores);
});
