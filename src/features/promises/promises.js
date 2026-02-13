function verificarUltimoCaracter(cadena) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!cadena || cadena.length === 0) {
                reject('La cadena está vacía');
                return;
            }
            
            const ultimoCaracter = cadena[cadena.length - 1].toLowerCase();
            const vocales = ['a', 'e', 'i', 'o', 'u'];
            
            if (vocales.includes(ultimoCaracter)) {
                resolve(ultimoCaracter);
            } else {
                reject('El caracter no es una vocal');
            }
        }, 500);
    });
}

function verificarCadena() {
    const cadena = document.getElementById('cadenaInput').value.trim();
    const resultadoDiv = document.getElementById('resultadoPromise');
    
    if (!cadena) {
        resultadoDiv.textContent = 'Por favor ingrese una cadena de texto';
        resultadoDiv.className = 'alert alert-warning';
        resultadoDiv.classList.remove('d-none');
        return;
    }

    resultadoDiv.textContent = 'Verificando...';
    resultadoDiv.className = 'alert alert-info';
    resultadoDiv.classList.remove('d-none');

    verificarUltimoCaracter(cadena)
        .then(vocal => {
            resultadoDiv.textContent = `✓ La cadena termina en la vocal: "${vocal}"`;
            resultadoDiv.className = 'alert alert-success';
        })
        .catch(error => {
            resultadoDiv.textContent = `✗ ${error}`;
            resultadoDiv.className = 'alert alert-danger';
        });
}

document.getElementById('cadenaInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        verificarCadena();
    }
});
