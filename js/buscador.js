// buscador.js
document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput');
    
    if (!searchForm || !searchInput) {
        console.error('No se encontró el formulario de búsqueda o el input');
        return;
    }
    
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const searchTerm = searchInput.value.trim().toLowerCase();
        
        if (searchTerm === '') {
            return;
        }
        
        // Buscar en todo el contenido de la página
        const pageContent = document.body.innerText.toLowerCase();
        const elements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li, td, span, div');
        
        let found = false;
        let firstMatch = null;
        
        // Quitar resaltados anteriores
        removeHighlights();
        
        // Buscar y resaltar coincidencias
        elements.forEach(element => {
            if (element.innerText.toLowerCase().includes(searchTerm)) {
                highlightText(element, searchTerm);
                found = true;
                if (!firstMatch) {
                    firstMatch = element;
                }
            }
        });
        
        if (found) {
            // Desplazarse al primer resultado
            if (firstMatch) {
                firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            
            // Mostrar mensaje de resultados
            showMessage(`Se encontraron resultados para "${searchTerm}"`, 'success');
        } else {
            showMessage(`No se encontraron resultados para "${searchTerm}"`, 'warning');
        }
    });
    
    function highlightText(element, searchTerm) {
        const text = element.innerHTML;
        const regex = new RegExp(`(${searchTerm})`, 'gi');
        element.innerHTML = text.replace(regex, '<mark class="bg-warning">$1</mark>');
    }
    
    function removeHighlights() {
        const highlights = document.querySelectorAll('mark');
        highlights.forEach(highlight => {
            const parent = highlight.parentNode;
            parent.replaceChild(document.createTextNode(highlight.textContent), highlight);
            parent.normalize();
        });
    }
    
    function showMessage(message, type) {
        // Eliminar mensajes anteriores
        const existingMessage = document.getElementById('searchMessage');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Crear nuevo mensaje
        const messageDiv = document.createElement('div');
        messageDiv.id = 'searchMessage';
        messageDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        messageDiv.style.top = '100px';
        messageDiv.style.right = '20px';
        messageDiv.style.zIndex = '1050';
        messageDiv.style.minWidth = '300px';
        messageDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;
        
        document.body.appendChild(messageDiv);
        
        // Auto-cerrar después de 3 segundos
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 3000);
    }
});