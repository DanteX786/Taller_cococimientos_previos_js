function calcularDoblePromise(numero) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(numero * 2);
        }, 2000);
    });
}

async function obtenerDoble(numero) {
    try {
        const resultado = await calcularDoblePromise(numero);
        return resultado;
    } catch (error) {
        throw error;
    }
}

let historialCalculos = [];

async function calcularDoble() {
    const numeroInput = document.getElementById('numeroInput');
    const resultadoDiv = document.getElementById('resultadoAsync');
    const numero = parseFloat(numeroInput.value);
    
    if (isNaN(numero)) {
        resultadoDiv.textContent = 'Por favor ingrese un número válido';
        resultadoDiv.className = 'alert alert-warning';
        resultadoDiv.classList.remove('d-none');
        return;
    }

    resultadoDiv.innerHTML = '<i class="bi bi-hourglass-split"></i> Calculando...';
    resultadoDiv.className = 'alert alert-info';
    resultadoDiv.classList.remove('d-none');

    try {
        const resultado = await obtenerDoble(numero);
        resultadoDiv.innerHTML = `<i class="bi bi-check-circle"></i> El doble de ${numero} es ${resultado}`;
        resultadoDiv.className = 'alert alert-success';
        
        agregarAlHistorial(numero, resultado);
        
    } catch (error) {
        resultadoDiv.innerHTML = `<i class="bi bi-x-circle"></i> Error: ${error.message}`;
        resultadoDiv.className = 'alert alert-danger';
    }
}

function agregarAlHistorial(numero, resultado) {
    const timestamp = new Date().toLocaleTimeString();
    historialCalculos.unshift({
        numero: numero,
        resultado: resultado,
        tiempo: timestamp
    });

    if (historialCalculos.length > 5) {
        historialCalculos.pop();
    }

    actualizarHistorial();
}

function actualizarHistorial() {
    const historialDiv = document.getElementById('historial');
    
    if (historialCalculos.length === 0) {
        historialDiv.innerHTML = '<div class="text-muted text-center">No hay cálculos realizados aún</div>';
        return;
    }

    let html = '';
    historialCalculos.forEach(calculo => {
        html += `
            <div class="list-group-item d-flex justify-content-between align-items-center">
                <span>
                    <strong>${calculo.numero}</strong> → <strong>${calculo.resultado}</strong>
                </span>
                <small class="text-muted">${calculo.tiempo}</small>
            </div>
        `;
    });
    
    historialDiv.innerHTML = html;
}

document.getElementById('numeroInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        calcularDoble();
    }
});
