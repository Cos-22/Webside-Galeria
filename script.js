const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.textContent = open ? '×' : '☰';
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded','false');
      menuToggle.textContent = '☰';
    }));

    document.getElementById('contactForm').addEventListener('submit', event => {
      event.preventDefault();
      const nombre = document.getElementById('nombre').value.trim();
      const email = document.getElementById('email').value.trim();
      const interes = document.getElementById('interes').value;
      const mensaje = document.getElementById('mensaje').value.trim();
      const texto = `Hola, soy ${nombre}. Me interesa: ${interes}.${email ? ` Mi correo es: ${email}.` : ''} ${mensaje ? `Mensaje: ${mensaje}` : 'Me gustaría recibir más información.'}`;
      window.open(`https://wa.me/525530500120?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
    });

    document.getElementById('year').textContent = new Date().getFullYear();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:0.12});
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
