document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("form-contacto");
    const campos = formulario.querySelectorAll("input, textarea");
    const aviso = document.getElementById("form-estado");
    const vistaPrevia = document.getElementById("consulta-previa");
    const titulo = document.getElementById("consulta-titulo");
    const texto = document.getElementById("consulta-texto");
    const enlaceDirecto = document.getElementById("whatsapp-directo");
    const enlaceConsulta = document.getElementById("consulta-whatsapp");

    function validarCampo(campo) {
        const valor = campo.value.trim();
        const error = document.getElementById(campo.getAttribute("aria-describedby"));
        let mensaje = "";

        if (campo.required && !valor) {
            mensaje = "Completa este campo.";
        } else if (campo.validity.typeMismatch) {
            mensaje = "Escribe un correo electrónico válido.";
        } else if (valor.length > campo.maxLength) {
            mensaje = "Usa hasta " + campo.maxLength + " caracteres.";
        }

        error.textContent = mensaje;
        error.hidden = !mensaje;

        if (mensaje) {
            campo.setAttribute("aria-invalid", "true");
        } else {
            campo.removeAttribute("aria-invalid");
        }

        return !mensaje;
    }

    formulario.addEventListener("input", (evento) => {
        if (evento.target.getAttribute("aria-invalid") === "true") {
            validarCampo(evento.target);
        }
        vistaPrevia.hidden = true;
        aviso.textContent = "";
    });

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        vistaPrevia.hidden = true;
        aviso.textContent = "";
        let primerError = null;

        campos.forEach((campo) => {
            if (!validarCampo(campo) && !primerError) {
                primerError = campo;
            }
        });

        if (primerError) {
            aviso.textContent = "Revisa los campos señalados antes de continuar.";
            primerError.focus();
            return;
        }

        const datos = new FormData(formulario);
        const lineas = [
            "Hola, RM Store.",
            "",
            datos.get("mensaje").trim(),
            "",
            "Asunto: " + datos.get("asunto").trim(),
            "Nombre: " + datos.get("nombre").trim()
        ];
        const correo = datos.get("correo").trim();

        if (correo) {
            lineas.push("Correo: " + correo);
        }

        try {
            const url = new URL(enlaceDirecto.href);
            if (url.protocol !== "https:" || url.hostname !== "wa.me") {
                throw new Error("Enlace de WhatsApp inválido.");
            }
            const mensaje = lineas.join("\n");
            url.searchParams.set("text", mensaje);
            texto.textContent = mensaje;
            enlaceConsulta.href = url.href;
            vistaPrevia.hidden = false;
            titulo.focus();
        } catch {
            aviso.textContent = "No se pudo preparar el borrador. Puedes usar el botón Abrir WhatsApp.";
        }
    });

    formulario.noValidate = true;
    formulario.querySelector('button[type="submit"]').disabled = false;
});
