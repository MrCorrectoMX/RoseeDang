<script>
  document.querySelector('.buscarToggle a').addEventListener('click', function (e) {
    e.preventDefault();
    const barra = document.querySelector('.barraBusqueda');
    barra.style.display = barra.style.display === 'none' ? 'flex' : 'none';
    });
</script>