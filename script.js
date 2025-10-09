window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.animar').forEach((el, i) => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(40px)';
    setTimeout(() => {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }, 400 + i * 150);
  });

  const fotoPerfil = document.querySelector('.foto-perfil');
  if (fotoPerfil) {
    fotoPerfil.style.transition = 'transform 1.0s';
    let direcao = 1;
    let pos = 5;
    setInterval(() => {
      pos += direcao * 1.5;
      if (pos > 18 || pos < -18) direcao *= -1;
      fotoPerfil.style.transform = `translateY(${pos}px)`;
    }, 40);
  }
});