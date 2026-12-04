// Busca por id
const formulario = document.querySelector("#formulario");
const resultado = document.querySelector("#resultado");

// Busca el primer elemento con la clase destacado
const destacado = document.querySelector(".destacado");

// Busca el primer encabezado h1
const titulo = document.querySelector("h1");

// Si no encuentra un elemento, devuelve null
const inexistente = document.querySelector("#no-existe");

resultado.innerHTML = `
 <p>#formulario: ${formulario.tagName}</p>
 <p>.destacado: ${destacado.textContent}</p>
 <p>h1: ${titulo.textContent}</p>
 <p>#no-existe: ${inexistente}</p>
`;
