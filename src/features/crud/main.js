const validateForm = () => {
    let email = document.getElementById("email").value;
    let name = document.getElementById("nombre").value;
    let doc = document.getElementById("documento").value;
    
    if (email === "" || name === "" || doc === "") {
        alert("Por favor, complete todos los campos obligatorios.");
        return false;
    }

    if (!email.includes("@")) {
        alert("Por favor, ingrese un correo electrónico válido.");
        return false;
    }
    
    let listData;
    if (localStorage.getItem("listData") === null) {
        listData = [];
    } else {
        listData = JSON.parse(localStorage.getItem("listData"));
    }
    
    const emailExists = listData.some(item => item.email === email);
    const docExists = listData.some(item => item.doc === doc);
    
    if (emailExists) {
        alert("El correo electrónico ya está registrado.");
        return false;
    }
    
    if (docExists) {
        alert("El número de documento ya está registrado.");
        return false;
    }
    
    return true;
}

function showData() {
    let listData;
    if (localStorage.getItem("listData") === null) {
        listData = [];
    } else {
        listData = JSON.parse(localStorage.getItem("listData"));
    }
    let html = "";

    listData.forEach(function (element, index) {
        html += `<tr>
                    <td>${element.email}</td>
                    <td>${element.name}</td>
                    <td>${element.doc}</td>
                    <td>
                        <button class="btn btn-sm btn-warning" onclick="editData(${index})">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteData(${index})">
                            <i class="bi bi-trash"></i>
                        </button>
                    </td>
                </tr>`;
    });
    document.getElementById("tableData").getElementsByTagName("tbody")[0].innerHTML = html;   
}

//Create Data
document.onload = showData();

function addData() {
    if (validateForm() == true) {
        let email = document.getElementById("email").value;
        let name = document.getElementById("nombre").value;
        let doc = document.getElementById("documento").value;

        let listData;
        if (localStorage.getItem("listData") === null) {
            listData = [];
        } else {
            listData = JSON.parse(localStorage.getItem("listData"));
        }
        listData.push({ email: email, name: name, doc: doc });
        localStorage.setItem("listData", JSON.stringify(listData));
        showData();

        document.getElementById("email").value = "";
        document.getElementById("nombre").value = "";
        document.getElementById("documento").value = "";
    }
}

function deleteData(index) {
    if (confirm("¿Está seguro de que desea eliminar este registro?")) {
        let listData;
        if (localStorage.getItem("listData") === null) {
            listData = [];
        } else {
            listData = JSON.parse(localStorage.getItem("listData"));
        }
        
        listData.splice(index, 1);
        localStorage.setItem("listData", JSON.stringify(listData));
        showData();
    }
}

function editData(index) {
    let listData;
    if (localStorage.getItem("listData") === null) {
        listData = [];
    } else {
        listData = JSON.parse(localStorage.getItem("listData"));
    }
    
    document.getElementById("email").value = listData[index].email;
    document.getElementById("nombre").value = listData[index].name;
    document.getElementById("documento").value = listData[index].doc;
    document.getElementById("studentId").value = index;
    
    document.getElementById("btnAdd").style.display = "none";
    document.getElementById("btnUpdate").style.display = "block";
}

document.getElementById("btnUpdate").addEventListener("click", function() {
    let index = document.getElementById("studentId").value;
    let email = document.getElementById("email").value;
    let name = document.getElementById("nombre").value;
    let doc = document.getElementById("documento").value;
    
    if (email === "" || name === "" || doc === "") {
        alert("Por favor, complete todos los campos obligatorios.");
        return;
    }
    
    if (!email.includes("@")) {
        alert("Por favor, ingrese un correo electrónico válido.");
        return;
    }
    
    let listData;
    if (localStorage.getItem("listData") === null) {
        listData = [];
    } else {
        listData = JSON.parse(localStorage.getItem("listData"));
    }
    
    listData[index] = { email: email, name: name, doc: doc };
    localStorage.setItem("listData", JSON.stringify(listData));
    showData();
    
    document.getElementById("email").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("documento").value = "";
    document.getElementById("studentId").value = "";
    
    document.getElementById("btnAdd").style.display = "block";
    document.getElementById("btnUpdate").style.display = "none";
});

document.getElementById("btnBorrarTodo").addEventListener("click", function() {
    if (confirm("¿Está seguro de que desea eliminar todos los registros?")) {
        localStorage.removeItem("listData");
        showData();
    }
});

document.getElementById("btnExportar").addEventListener("click", function() {
    let listData;
    if (localStorage.getItem("listData") === null) {
        listData = [];
    } else {
        listData = JSON.parse(localStorage.getItem("listData"));
    }
    
    let dataStr = JSON.stringify(listData, null, 2);
    let dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    let exportFileDefaultName = 'datos.json';
    
    let linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
});