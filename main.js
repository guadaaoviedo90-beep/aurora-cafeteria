// Lógica para el formulario de contacto [12]
const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', function (evento) {
  // Evita la recarga de la página [12]
  evento.preventDefault();
  
  // Mensaje de éxito
  alert('¡Gracias por tu mensaje! Aurora Cafetería te contactará pronto.');
  
  // Limpia los campos
  formulario.reset();
});