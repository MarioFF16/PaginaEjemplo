// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Obtener referencias a los elementos
    const primerDiv = document.getElementById('Primero');
    const segundoDiv = document.getElementById('Segundo');
    const abrirBtn = document.getElementById('abrirBtn');
    
    // Configurar el evento click del botón
    abrirBtn.addEventListener('click', function() {
        // Deshabilitar el botón durante la animación
        abrirBtn.disabled = true;
        
        // Aplicar animación de desaparición al primer div
        primerDiv.classList.add('desaparecer-abajo');
        
        // Esperar a que termine la animación de desaparición
        setTimeout(function() {
            // Ocultar el primer div completamente
            primerDiv.classList.remove('visible');
            primerDiv.classList.remove('desaparecer-abajo');
            primerDiv.classList.add('oculto');
            
            // Mostrar el segundo div (pero aún fuera de pantalla)
            segundoDiv.classList.remove('oculto');
            segundoDiv.classList.add('visible');
            
            // Forzar un reflow para reiniciar la animación
            void segundoDiv.offsetWidth;
            
            // Aplicar animación de aparición al segundo div
            segundoDiv.classList.add('aparecer-arriba');
            
            // Habilitar el botón nuevamente
            abrirBtn.disabled = false;
            
        }, 600); // 600ms = duración de la animación de desaparición
    });
    
    // Opcional: Función para reiniciar (volver al primer div)
    // Puedes agregar un botón en el segundo div si necesitas volver atrás
});