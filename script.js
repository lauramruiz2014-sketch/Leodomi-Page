// Configuración de Contactos WhatsApp
const contacts = {
    erika: {
        name: "Erika",
        phone: "525560100772"
    },
    manuel: {
        name: "Manuel",
        phone: "525614945497"
    }
};

// Toggle Menú Móvil
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Toggle Flotante WhatsApp
    const waMainBtn = document.getElementById('wa-main-btn');
    const waOptions = document.getElementById('wa-options');

    if (waMainBtn && waOptions) {
        waMainBtn.addEventListener('click', (e) => {
            e.preventDefault();
            waOptions.classList.toggle('active');
        });

        // Cerrar al hacer clic fuera
        document.addEventListener('click', (e) => {
            if (!waMainBtn.contains(e.target) && !waOptions.contains(e.target)) {
                waOptions.classList.remove('active');
            }
        });
    }

    // Lógica Formulario Negocios (B2B)
    const b2bForm = document.getElementById('b2b-form');
    if (b2bForm) {
        b2bForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const empresa = document.getElementById('empresa').value;
            const producto = document.getElementById('producto').value;
            const cantidad = document.getElementById('cantidad').value;
            const logo = document.getElementById('logo').value;
            const fecha = document.getElementById('fecha').value;
            const ciudad = document.getElementById('ciudad').value;

            const text = `Hola Manuel, me interesa una cotización B2B.\n\nEmpresa: ${empresa}\nProducto: ${producto}\nCantidad: ${cantidad}\n¿Cuenta con logo?: ${logo}\nFecha tentativa: ${fecha}\nCiudad/Entrega: ${ciudad}\n\n¿Podemos revisarlo?`;
            
            const url = `https://wa.me/${contacts.manuel.phone}?text=${encodeURIComponent(text)}`;
            window.open(url, '_blank');
        });
    }
});

/**
 * Función genérica para enviar mensaje de WhatsApp para productos del catálogo.
 * Permite que el usuario asigne a Erika (default para catálogo menudeo) o Manuel si es mayoreo.
 */
function cotizarProducto(producto, predefinido = 'erika') {
    const defaultText = `Hola, me interesa cotizar un producto que vi en la página.\n\nProducto: ${producto}\n\n¿Me apoyan con precio y tiempo de entrega?`;
    enviarWhatsApp(predefinido, defaultText);
}

function contactarVendedor(vendedor) {
    const defaultText = `Hola, vengo de la página web y requiero más información.`;
    enviarWhatsApp(vendedor, defaultText);
}

function enviarWhatsApp(vendedorKey, msj) {
    const vendedor = contacts[vendedorKey] || contacts.erika;
    const url = `https://wa.me/${vendedor.phone}?text=${encodeURIComponent(msj)}`;
    window.open(url, '_blank');
}
