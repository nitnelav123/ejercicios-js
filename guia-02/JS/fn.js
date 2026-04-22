/*
//Ejercicio 01: Mostrar el primer personaje

fetch("https://thesimpsonsapi.com/api/characters")
    .then(response => response.json())
    .then(data =>  
        document.getElementById("personaje_id").innerHTML="Nombre del primer personaje: "+data.results[0].name);
*/

/*
//Ejercicio 02: Lista de nombres con forEach

fetch("https://thesimpsonsapi.com/api/characters")
        .then(response => response.json())
        .then(data =>{
            let lista = document.getElementById("lista_id");
            data.results.slice(0,5).forEach(nombre =>{
                lista.innerHTML += "<li>" + nombre.name + "</li>";
            });
        });
*/

/*
//Ejercicio 03: Filtrar solo mujeres

fetch("https://thesimpsonsapi.com/api/characters")
        .then(response => response.json())
        .then(data =>{
            let registro = document.getElementById("registro_id");
            let personaje = data.results.filter(personajes => personajes.gender === "Female");

            registro.innerHTML += "<p>" +"Se encontraron "+ personaje.length +" personajes femeninos" + "</p>";
            
            personaje.forEach(nombres => {
                registro.innerHTML += "<li>" + nombres.name + "</li>";
            })
        })
*/

/*
//Ejercicio 04: Nombre y ocupación

fetch("https://thesimpsonsapi.com/api/characters")
        .then(response => response.json())
        .then(data =>{
            let listas = document.getElementById("listas_id");

            data.results.forEach(personaje => {
                listas.innerHTML += `<li>${personaje.name} - ${personaje.occupation}</li>`;
            })
        })
*/

/*
//Ejercicio 05: El personaje más viejo

fetch("https://thesimpsonsapi.com/api/characters")
        .then(response => response.json())
        .then(data =>{
            let resultado = document.getElementById("resultado_id");
            let personaje = data.results;
            let mayorPersonaje = personaje.reduce((mayor, personaje) => {
                if(personaje.age > mayor.age){
                    return personaje;
                }else{
                    return mayor;
                }
            });
            resultado.innerHTML +=`El personaje mas viejo es ${mayorPersonaje.name} con ${mayorPersonaje.age} años`;
        });

*/

/*
//Ejercicio 06: Buscador de personaje

const inputPersonaje = document.getElementById("nombre_id");
const botonBuscar= document.getElementById("boton_id");
let resultado= document.getElementById("resultado_id");
   
botonBuscar.addEventListener("click", function(){
    let nombrePersonaje= inputPersonaje.value;

        fetch("https://thesimpsonsapi.com/api/characters")
        .then(response => response.json())
        .then(data =>{
            const sujeto = data.results;
            const buscarPersonaje = sujeto.find(nombres =>  nombres.name.toLowerCase() === nombrePersonaje.toLowerCase());

            if(buscarPersonaje){
                resultado.innerHTML += `Nombre: ${buscarPersonaje.name} - Ocupacion: ${buscarPersonaje.occupation} - Edad: ${buscarPersonaje.age}`;
            }else{
                resultado.innerHTML += `Personaje no encontrado`;
            }

        }) 
        
});
*/

/*
//Ejercicio 07: ¿Existe esa ocupación?

const inputOcupacion = document.getElementById("nombre_id");
const botonVerificar= document.getElementById("boton_id");
let resultado= document.getElementById("resultado_id");
   
botonVerificar.addEventListener("click", function(){
    let ocupacionPersonaje= inputOcupacion.value;

        fetch("https://thesimpsonsapi.com/api/characters")
            .then(response => response.json())
            .then(data =>{
            
                const sujeto = data.results;
                const verificarOcupacion = sujeto.some(ocupacion => ocupacion.occupation.toLowerCase() === ocupacionPersonaje.toLowerCase());

                if(verificarOcupacion){
                    resultado.innerHTML += `Sí, existe un personaje con esa ocupación`;
                }else{
                    resultado.innerHTML += `No se encontró ninguno`;
                }

        })      
});
*/

/*
//Ejercicio 08: Los 5 personajes más jóvenes

fetch("https://thesimpsonsapi.com/api/characters")
    .then(response => response.json())
    .then(data => {
        let ordenar = document.getElementById("ordenar_id");
        let porEdad = data.results
            .filter(pj => pj.age !== null)
            .sort((a, b) => a.age - b.age);

        porEdad.slice(0, 5).forEach(ordenarEdad =>  { 
            ordenar.innerHTML += `<li>${ordenarEdad.name} - ${ordenarEdad.age} años</li>`;
        })
    })

*/

/*
/Ejercicio 09: Galería de personajes con imagen

fetch("https://thesimpsonsapi.com/api/characters")
    .then(response => response.json())
    .then(data => {
        let tarjeta = document.getElementById("tarjeta_id");
        let galeria = data.results.slice(0,8);
        
        galeria.forEach(personajes => {
            tarjeta.innerHTML += `<div style="border: 1px solid gray; padding: 10px; margin: 5px; display: inline-block;">
                                  <img src="https://cdn.thesimpsonsapi.com/200${personajes.portrait_path}">
                                  <p>Nombre: ${personajes.name}</p>
                                  <p>Ocupacion: ${personajes.occupation}</p>
                                  <p>Edad: ${personajes.age !== null ? personajes.age + " años" : "Desconocida"}</p>
                                  </div>`;
        })
    })

*/

/*
//Ejercicio 10: Estadísticas de género con reduce

fetch("https://thesimpsonsapi.com/api/characters")
    .then(response => response.json())
    .then(data => {
            let resultado = document.getElementById("resultado_id");
            let personaje = data.results;
            let personajeGenero = personaje.reduce((acumulador, personaje) => {
                acumulador[personaje.gender] = (acumulador[personaje.gender] || 0) + 1;
                return acumulador;
            }, {})

            resultado.innerHTML += `Personajes masculinos: ${personajeGenero["Male"]} personajes
                                    <br>
                                    Personajes femeninos: ${personajeGenero["Female"]} personajes`;

    })
*/

/*
//Ejercicio 11: El nombre del primero

fetch("https://rickandmortyapi.com/api/character")
    .then(response => response.json())
    .then(data => {
            document.getElementById("personaje_id").innerHTML += "Nombre del primer personaje: "+ data.results[0].name;
    })

*/

/*
//Ejercicio 12: El nombre del primero

fetch("https://rickandmortyapi.com/api/character")
    .then(response => response.json())
    .then(data => {
            const lista = document.getElementById("lista_id");

            data.results.slice(0, 5).forEach( personaje => {
                lista.innerHTML += `<li>${personaje.name} - ${personaje.status}</li>`;
            })
    })
*/


/*
//Ejercicio 13: Solo personajes vivos

fetch("https://rickandmortyapi.com/api/character")
    .then(response => response.json())
    .then(data => {
            const nombre = document.getElementById("nombres_id");
            const lista = document.getElementById("lista_id");
            const personajesVivos = data.results.filter(personaje => personaje.status === "Alive");

            nombre.innerHTML += `Personajes vivos en esta pagina: ${personajesVivos.length}`;
            personajesVivos.forEach(nombres => {
                lista.innerHTML += `<li>${nombres.name}</li>`
            })
    })
*/

/*
//Ejercicio 14: Solo personajes humanos

fetch("https://rickandmortyapi.com/api/character")
    .then(response => response.json())
    .then(data => {
            const cantidad = document.getElementById("cantidad_id");
            const lista = document.getElementById("lista_id");
            const personajesHumanos = data.results.filter(personaje => personaje.species === "Human");

            cantidad.innerHTML += `Personajes humanos en esta pagina: ${personajesHumanos.length}`;
            personajesHumanos.forEach(nombres => {
                lista.innerHTML += `<li>${nombres.name} - ${nombres.species}</li>`
            })

    })
*/

/*
//Ejercicio 15: Buscar personaje por ID

const input = document.getElementById("input_id");
const boton = document.getElementById("boton_id");
const resultado = document.getElementById("resultado_id");

    boton.addEventListener("click",function(){
        fetch(`https://rickandmortyapi.com/api/character/${input.value}`)
            .then(response => response.json())
            .then(data => {
                    if(data.error){
                        resultado.innerHTML = "Personaje no encontrado";
                    }else{
                        resultado.innerHTML = `Nombre: ${data.name} - Estado: ${data.status}
                        <br> 
                        <img src="${data.image}">`
                    }
                     
                })
                    
        })
*/

/*
//Ejercicio 16: Ordenar por cantidad de episodios

fetch("https://rickandmortyapi.com/api/character")
    .then(response => response.json())
    .then(data => {
            const resultado = document.getElementById("resultado_id");
            const episodios = data.results.filter(personajes => personajes.episode.length);
            const ordenar = episodios.sort((a, b) => b.episode.length - a.episode.length)

            ordenar.forEach(personaje => {
                resultado.innerHTML += `
                                        <h4>${personaje.name}</h4>
                                        <p>Episodios: ${personaje.episode.length}</p>
                                        `;
            })
    })
    .catch(error => {
        console.error("Error:", error);
    });
*/


/*

//Ejercicio 17: ¿Todos tienen imagen?

fetch("https://rickandmortyapi.com/api/character")
    .then(response => response.json())
    .then(data => {
            const resultado = document.getElementById("resultado_id");    
            const personaje = data.results.every(imagen => imagen.image !== "");

            if(personaje){
                resultado.innerHTML += `Todos los personajes tienen imagen`;
            }else{
                resultado.innerHTML += `Hay personajes sin imagen`;
            }
    
        })


*/

/*
//Ejercicio 18: Buscador con imagen

const input = document.getElementById("input_id");
const boton = document.getElementById("boton_id");
const resultado = document.getElementById("resultado_id");

    boton.addEventListener("click",function(){
            fetch(`https://rickandmortyapi.com/api/character?name=${input.value}`)
                .then(response => response.json())
                .then(data => {
                        const personajes = data.results;

                        personajes.forEach(personaje => {
                            resultado.innerHTML +=`<div style="border: 1px solid gray; padding: 10px; margin: 5px; display: inline-block;">
                                                  <img src= "${personaje.image}">
                                                  <p>Nombre: ${personaje.name}</p>
                                                  <p>Estado: ${personaje.status}</p>
                                                  </div>`;
                        });
                    
                })
                
    });
*/    


/*
//Ejercicio 19: Agrupar por especie

fetch("https://rickandmortyapi.com/api/character")
    .then(response => response.json())
    .then(data => {
            const resultado = document.getElementById("resultado_id");
            const personajes = data.results;
            const personajeEspecie = personajes.reduce((acumulador, especie) => {
                if(acumulador[especie.species] === undefined){
                    acumulador[especie.species] = 0;
                }
                acumulador[especie.species] += 1;
                return acumulador;
            }, {})
    
             Object.entries(personajeEspecie).forEach(([especie, cantidad]) => {
                resultado.innerHTML += `<p>${especie}:  ${cantidad}</p>`;
             })
                    

        });

*/

/*
//Ejercicio 20: Dashboard completo

fetch("https://rickandmortyapi.com/api/character")
    .then(response => response.json())
    .then(data => {
            const resultado = document.getElementById("resultado_id");
            const lista = document.getElementById("lista_id");
            const personaje = data.results;
            const personajesVivos = personaje.filter(personajes => personajes.status === "Alive");
            const personajesMuertos = personaje.filter(personajes => personajes.status === "Dead");
            const personajesDesconocido = personaje.filter(personajes => personajes.status === "unknown");
            const personajeEpisodio = personaje.sort((a, b) => b.episode.length - a.episode.length);
            const maximo = personajeEpisodio[0];
            const minimo = personajeEpisodio[personajeEpisodio.length - 1];
            const especies = personaje.map(personajes => personajes.species);
            const especiesUnicas = new Set(especies);
                
         
            
            resultado.innerHTML += `<p>Total de personajes en la primera pagina: ${personaje.length}</p>
                                    <p>Personajes vivos: ${personajesVivos.length}</p>
                                    <p>Personajes muertos: ${personajesMuertos.length}</p>
                                    <p>Personajes con estado desconocido: ${personajesDesconocido.length}</p>
                                    <p>Personaje con mas episodios: ${maximo.name} - ${maximo.episode.length} episodios</p>
                                    <p>Personaje con menos episodios: ${minimo.name} - ${minimo.episode.length} episodios</p>
                                    `;
            
            resultado.innerHTML += `Lista de especies:`
            Array.from(especiesUnicas).forEach(especie => {
                lista.innerHTML += `<li>${especie}</li>`;
            })
    
        })
*/


