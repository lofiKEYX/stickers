document.getElementById('img-reto1').onclick = function () {
  if (this.classList.contains('con-borde')) {
    this.classList.remove('con-borde');
  } else {
    this.classList.add('con-borde');
  }
};

function calcularStickers() {
  var total = Number(document.getElementById('cant1').value) +
    Number(document.getElementById('cant2').value) +
    Number(document.getElementById('cant3').value);
  var p = document.getElementById('resultado-stickers');
  if (total <= 10) {
    p.textContent = 'Llevas ' + total + ' stickers';
  } else {
    p.textContent = 'Llevas demasiados stickers';
  }
}

function verificarPassword() {
  var password = document.getElementById('dig1').value +
    document.getElementById('dig2').value +
    document.getElementById('dig3').value;
  var p = document.getElementById('resultado-password');
  if (password === '911') {
    p.textContent = 'password 1 correcto';
    p.className = 'ok';
  } else if (password === '714') {
    p.textContent = 'password 2 correcto';
    p.className = 'ok';
  } else {
    p.textContent = 'password incorrecto';
    p.className = 'fail';
  }
}