//Array para almacenar mascotas
let pets = [];

//Referencias del formulario, contenedor y plantilla
const form = document.getElementById('form');
const petList = document.getElementById('container');
const plantilla = document.getElementById('plantilla');

//Expresiones regulares de la URL de la imagen y del código de mascota
const urlRegex = /(https?:\/\/.*\.(?:png|jpg|jpeg|gif))/i;
const codeRegex = /^[A-Za-z]{3}\d{3}$/;

//Evento submit para añadir y modificar las mascotas
form.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById("name");
    const description = document.getElementById("description");
    const img = document.getElementById("img");
    const date = document.getElementById("date");
    const priceInput = document.getElementById("price");
    const code = document.getElementById("code");

    //Conversión a float para poder hacer la validación del precio
    const price = parseFloat(priceInput.value);

    //Validaciones de los campos
    if (
        name.value.trim() === "" ||
        description.value.trim() === "" ||
        img.value.trim() === "" ||
        date.value.trim() === "" ||
        priceInput.value.trim() === "" ||
        code.value.trim() === ""
    ) {
        alert("Debes rellenar todos los campos");
        return;
    }

    if (!urlRegex.test(img.value)) {
        alert("La URL no es correcta");
        return;
    }

    //Creamos una fecha con el valor de la fecha de nuestro formulario para poder compararlo con la fecha de hoy
    if (new Date(date.value) > new Date()) {
        alert("La fecha debe ser anterior a hoy");
        return;
    }

    if (price <= 0) {
        alert("El precio debe ser mayor que 0");
        return;
    }

    if (!codeRegex.test(code.value)) {
        alert("El formato del código no es adecuado, son 3 letras y 3 números");
        return;
    }

    /*Primero buscamos la posición de la mascota en el array,
    si el existingPetIndex es mayor que 0 es porque coincide con otra mascota entonces estás editando esa mascota
    si es menor que 0 es porque la mascota no existe, entonces se crea*/

    let existingPetIndex = -1;

    for (let i = 0; i < pets.length; i++) {
        if (pets[i].code === code.value) { 
            existingPetIndex = i;
            break;                
        }
    }

    if (existingPetIndex >= 0) {
        pets[existingPetIndex] = {
            name: name.value,
            description: description.value,
            img: img.value,
            date: date.value,
            price: price,
            code: code.value
        };
        alert("Mascota actualizada correctamente");
    } else {
        pets.push({
            name: name.value,
            description: description.value,
            img: img.value,
            date: date.value,
            price: price,
            code: code.value
        });
        alert("Mascota agregada correctamente");
    }

    //Vaciar campos del formulario
    name.value = "";
    description.value = "";
    img.value = "";
    date.value = "";
    priceInput.value = "";
    code.value = "";

    renderPets();
});

//Función para actualizar la lista
function renderPets() {
    petList.innerHTML = ''; 

    pets.forEach((pet, index) => {
        const petCard = plantilla.cloneNode(true);
        petCard.style.display = 'block';
        petCard.id = '';

        //Copiamos el contenido del array en los atributos de la tarjeta
        petCard.querySelector(".card-title").textContent = pet.name;
        petCard.querySelector(".card-description").textContent = `Descripción: ${pet.description}`;
        petCard.querySelector(".card-code").textContent = `Código: ${pet.code}`;
        petCard.querySelector(".card-date").textContent = `Fecha de nacimiento: ${pet.date}`;
        petCard.querySelector(".card-price").textContent = `Precio: €${pet.price}`;
        petCard.querySelector("img").src = pet.img;
        petCard.querySelector("img").alt = pet.name;

        //Editar mascota
        const editButton = petCard.querySelector(".edit");
        editButton.addEventListener('click', () => {
            document.getElementById("name").value = pet.name;
            document.getElementById("description").value = pet.description;
            document.getElementById("img").value = pet.img;
            document.getElementById("date").value = pet.date;
            document.getElementById("price").value = pet.price;
            document.getElementById("code").value = pet.code;
        });

        //Eliminar mascota
        const deleteButton = petCard.querySelector(".delete");
        deleteButton.addEventListener('click', () => {
            pets.splice(index, 1);
            renderPets();
        });

        petList.appendChild(petCard);
    });
}


