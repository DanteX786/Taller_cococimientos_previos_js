function extraerPropiedades() {
    const person = {
        name: 'Juan Carlos Valencia',
        age: 30,
        city: 'Cali',
        profession: 'Desarrollador'
    };

    const { name, age, profession } = person;
    
    document.getElementById('nombreExtraido').textContent = name;
    document.getElementById('edadExtraida').textContent = age + ' años';
    document.getElementById('profesionExtraida').textContent = profession;

    const resultadoDiv = document.getElementById('resultadoDestructuring');
    resultadoDiv.innerHTML = `
        <strong>Propiedades extraídas:</strong><br>
        <strong>Nombre:</strong> ${name}<br>
        <strong>Edad:</strong> ${age}<br>
        <strong>Profesión:</strong> ${profession}
    `;
    resultadoDiv.className = 'alert alert-success';
    resultadoDiv.classList.remove('d-none');
}

window.addEventListener('load', function() {
    setTimeout(extraerPropiedades, 500);
});
