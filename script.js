const productos = [
    {
      nombre: "sudadera",
      descripcion: "Clásica y versátil.",
      precio: 2500,
      imagen: "img1.webp"
    },
    {
      nombre: "sudadera",
      descripcion: "gamusa",
      precio: 3500,
      imagen: "img2.jpeg"
    },
    {
      nombre: "sudadera",
      descripcion: "a la moda y comoda.",
      precio: 8899,
      imagen: "img3.jpeg"
    },
    {
      nombre: "modelo nuevo de sudadera",
      descripcion: "Máximo rendimiento y potencial deportivo.",
      precio: 12597,
      imagen: "img4.jpeg"
    }
  ]; 
  
  const catalogo = document.getElementById('catalogo');
  
  function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';
  
    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
  
    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;
  
    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;
  
    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;
  
    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';
  
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);
  
    return card;
  }
  
  function renderizarCatalogo() {
    productos.forEach(producto => {
      const tarjeta = crearTarjetaProducto(producto);
      catalogo.appendChild(tarjeta);
    });
  }
  
  window.onload = renderizarCatalogo;
  
  
  