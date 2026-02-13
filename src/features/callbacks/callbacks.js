const baseDatos1 = ['Canada', 'EUA', 'Mexico', 'Ecuador', 'Brazil', 'Argentina', 'Uruguay'];
const baseDatos2 = ['Japón', 'Irán', 'Corea del Sur', 'Alemania', 'Croacia', 'España', 'Inglaterra'];

function encontrado(pais) {
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.textContent = `País encontrado: ${pais}`;
    resultadoDiv.className = 'alert alert-success';
    resultadoDiv.classList.remove('d-none');
}

function noEncontrado() {
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.textContent = 'Dato no encontrado';
    resultadoDiv.className = 'alert alert-danger';
    resultadoDiv.classList.remove('d-none');
}

function busquedaBaseDatos1(pais, callbackEncontrado, callbackNoEncontrado) {
    setTimeout(() => {
        const encontradoEnBD1 = baseDatos1.includes(pais);
        if (encontradoEnBD1) {
            callbackEncontrado(pais);
        } else {
            callbackNoEncontrado(pais);
        }
    }, 500);
}

function busquedaBaseDatos2(pais, callbackEncontrado, callbackNoEncontrado) {
    setTimeout(() => {
        const encontradoEnBD2 = baseDatos2.includes(pais);
        if (encontradoEnBD2) {
            callbackEncontrado(pais);
        } else {
            callbackNoEncontrado();
        }
    }, 500);
}

function buscarPais() {
    const pais = document.getElementById('paisBuscar').value.trim();
    
    if (!pais) {
        const resultadoDiv = document.getElementById('resultado');
        resultadoDiv.textContent = 'Por favor ingrese un país para buscar';
        resultadoDiv.className = 'alert alert-warning';
        resultadoDiv.classList.remove('d-none');
        return;
    }

    busquedaBaseDatos1(pais, encontrado, (paisNoEncontrado) => {
        busquedaBaseDatos2(paisNoEncontrado, encontrado, noEncontrado);
    });
}

document.getElementById('paisBuscar').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        buscarPais();
    }
});
