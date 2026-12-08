'use strict';
// A interação apenas revela um texto. Não lê os campos nem envia dados.
const button = document.getElementById('simulate');
const result = document.getElementById('result');
button.addEventListener('click', () => {
  result.hidden = false;
  button.setAttribute('aria-expanded', 'true');
  button.textContent = 'Simulação concluída';
});
