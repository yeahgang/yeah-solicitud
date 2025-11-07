document.addEventListener("DOMContentLoaded", function() {
  const enviarBtn = document.getElementById("enviar");
  const respuestaEl = document.getElementById("respuesta");
  const statusEl = document.getElementById("status");

  enviarBtn.addEventListener("click", async function() {
    const texto = respuestaEl.value.trim();
    if (!texto) {
      statusEl.textContent = "Escribe algo antes de enviar.";
      return;
    }

    enviarBtn.disabled = true;
    statusEl.textContent = "Enviando...";

    try {
      const res = await fetch("/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ respuesta: texto })
      });
      const data = await res.json();

      if (data.ok) {
        statusEl.textContent = "Respuesta enviada ✅";
        respuestaEl.value = "";
      } else {
        statusEl.textContent = "Error al enviar";
      }
    } catch (err) {
      console.error(err);
      statusEl.textContent = "Error de conexión";
    } finally {
      enviarBtn.disabled = false;
      setTimeout(() => { statusEl.textContent = ""; }, 3000);
    }
  });
});
