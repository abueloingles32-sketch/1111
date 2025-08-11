document.addEventListener('DOMContentLoaded', () => {

    const mainPage = document.getElementById('main-page');
    const adminPage = document.getElementById('admin-page');
    const juegoPage = document.getElementById('juego-page');
    const goToAdminBtn = document.getElementById('go-to-admin');
    const goToMainBtn = document.getElementById('go-to-main');
    
    let juegos = JSON.parse(localStorage.getItem('juegos')) || [
        {
            id: 1,
            titulo: 'Space Shooter',
            descripcion: 'Un clásico juego de disparos en el espacio.',
            imagen: 'https://placehold.co/400x200/000000/fff?text=Space+Shooter',
            categoria: 'accion',
            url: 'https://html5-game.github.io/html5-game-space-shooter-2d/'
        },
        {
            id: 2,
            titulo: 'Carrera Turbo',
            descripcion: 'Conduce a máxima velocidad por circuitos increíbles.',
            imagen: 'https://placehold.co/400x200/000000/fff?text=Carrera+Turbo',
            categoria: 'carreras',
            url: 'https://html5-game.github.io/html5-game-2d-car-race/'
        },
        {
            id: 3,
            titulo: 'Misterio en el Bosque',
            descripcion: 'Resuelve el misterio de un bosque encantado.',
            imagen: 'https://placehold.co/400x200/000000/fff?text=Misterio',
            categoria: 'aventura',
            url: 'https://html5-game.github.io/html5-game-adventurer/'
        },
        {
            id: 4,
            titulo: 'Fireboy and Watergirl: The Forest Temple',
            descripcion: 'Ayuda a Fireboy y Watergirl a explorar el Templo del Bosque, resolviendo puzles y superando trampas para llegar a la salida.',
            imagen: 'https://placehold.co/400x200/000000/fff?text=Fireboy+and+Watergirl',
            categoria: 'aventura',
            url: 'https://www.minijuegos.com/juego/fireboy-and-watergirl-the-forest-temple'
        }
    ];
    
    localStorage.setItem('juegos', JSON.stringify(juegos));

    if (mainPage) {
        const linksCategorias = document.querySelectorAll('.categorias a');
        const juegosContainer = document.getElementById('juegos-container');
        const inputBuscador = document.querySelector('.buscador input');

        const renderJuegosPaginaPrincipal = (juegosParaMostrar) => {
            juegosContainer.innerHTML = '';
            if (juegosParaMostrar.length === 0) {
                juegosContainer.innerHTML = '<p style="color: var(--color-neon-rosa); text-align: center;">No se encontraron juegos con ese filtro.</p>';
                return;
            }

            juegosParaMostrar.forEach(juego => {
                const juegoDiv = document.createElement('div');
                juegoDiv.className = 'juego';
                juegoDiv.dataset.categoria = juego.categoria;
                juegoDiv.innerHTML = `
                    <a href="juego.html?id=${juego.id}">
                        <img src="${juego.imagen}" alt="${juego.titulo}">
                        <div class="juego-info">
                            <h3>${juego.titulo}</h3>
                            <p>${juego.descripcion}</p>
                        </div>
                    </a>
                `;
                juegosContainer.appendChild(juegoDiv);
            });
        };

        linksCategorias.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                linksCategorias.forEach(l => l.classList.remove('active'));
                link.classList.add('active');

                const categoriaSeleccionada = link.dataset.categoria;
                const juegosFiltrados = juegos.filter(juego => {
                    return categoriaSeleccionada === 'todos' || juego.categoria === categoriaSeleccionada;
                });
                renderJuegosPaginaPrincipal(juegosFiltrados);
            });
        });

        inputBuscador.addEventListener('keyup', (e) => {
            const textoBuscado = e.target.value.toLowerCase();
            const juegosBuscados = juegos.filter(juego => {
                return juego.titulo.toLowerCase().includes(textoBuscado);
            });
            renderJuegosPaginaPrincipal(juegosBuscados);
        });

        renderJuegosPaginaPrincipal(juegos);
    }
    
    if (adminPage) {
        const juegoForm = document.getElementById('juego-form');
        const juegoIdInput = document.getElementById('juego-id');
        const juegoTituloInput = document.getElementById('juego-titulo');
        const juegoDescripcionInput = document.getElementById('juego-descripcion');
        const juegoImagenInput = document.getElementById('juego-imagen');
        const juegoCategoriaSelect = document.getElementById('juego-categoria');
        const juegoUrlInput = document.getElementById('juego-url');
        const submitBtn = document.getElementById('submit-btn');
        const listaJuegosAdmin = document.getElementById('lista-juegos-admin');
        
        const renderJuegosAdmin = () => {
            listaJuegosAdmin.innerHTML = '';
            if (juegos.length === 0) {
                listaJuegosAdmin.innerHTML = '<p style="color: var(--color-neon-rosa); text-align: center;">No hay juegos para gestionar.</p>';
                return;
            }
            juegos.forEach(juego => {
                const li = document.createElement('li');
                li.className = 'juego-item';
                li.innerHTML = `
                    <span>${juego.titulo}</span>
                    <div class="acciones">
                        <button class="btn-editar" data-id="${juego.id}"><i class="fas fa-edit"></i></button>
                        <button class="btn-eliminar" data-id="${juego.id}"><i class="fas fa-trash"></i></button>
                    </div>
                `;
                listaJuegosAdmin.appendChild(li);
            });
        };

        const guardarJuegos = () => {
            localStorage.setItem('juegos', JSON.stringify(juegos));
            renderJuegosAdmin();
            if (mainPage) {
                renderJuegosPaginaPrincipal(juegos);
            }
        };

        juegoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const id = juegoIdInput.value;
            const titulo = juegoTituloInput.value;
            const descripcion = juegoDescripcionInput.value;
            const imagen = juegoImagenInput.value;
            const categoria = juegoCategoriaSelect.value;
            const url = juegoUrlInput.value;

            if (id) {
                const juegoIndex = juegos.findIndex(j => j.id === parseInt(id));
                if (juegoIndex !== -1) {
                    juegos[juegoIndex] = { id: parseInt(id), titulo, descripcion, imagen, categoria, url };
                }
                submitBtn.textContent = 'Añadir Juego';
            } else {
                const nuevoJuego = {
                    id: Date.now(),
                    titulo,
                    descripcion,
                    imagen,
                    categoria,
                    url
                };
                juegos.push(nuevoJuego);
            }

            juegoForm.reset();
            juegoIdInput.value = '';
            guardarJuegos();
        });

        listaJuegosAdmin.addEventListener('click', (e) => {
            if (e.target.closest('.btn-eliminar')) {
                const id = e.target.closest('.btn-eliminar').dataset.id;
                juegos = juegos.filter(j => j.id !== parseInt(id));
                guardarJuegos();
            }

            if (e.target.closest('.btn-editar')) {
                const id = e.target.closest('.btn-editar').dataset.id;
                const juegoAEditar = juegos.find(j => j.id === parseInt(id));

                if (juegoAEditar) {
                    juegoIdInput.value = juegoAEditar.id;
                    juegoTituloInput.value = juegoAEditar.titulo;
                    juegoDescripcionInput.value = juegoAEditar.descripcion;
                    juegoImagenInput.value = juegoAEditar.imagen;
                    juegoCategoriaSelect.value = juegoAEditar.categoria;
                    juegoUrlInput.value = juegoAEditar.url;
                    submitBtn.textContent = 'Guardar Cambios';
                }
            }
        });
    }

    if (juegoPage) {
        const urlParams = new URLSearchParams(window.location.search);
        const juegoId = urlParams.get('id');
        const juego = juegos.find(j => j.id === parseInt(juegoId));

        if (juego) {
            document.getElementById('juego-titulo').textContent = juego.titulo;
            document.getElementById('juego-descripcion').textContent = juego.descripcion;
            document.getElementById('game-iframe').src = juego.url;

            const likeBtn = document.getElementById('like-btn');
            const dislikeBtn = document.getElementById('dislike-btn');
            const likeCountSpan = document.getElementById('like-count');
            const dislikeCountSpan = document.getElementById('dislike-count');
            
            let votos = JSON.parse(localStorage.getItem(`votos-${juego.id}`)) || { likes: 0, dislikes: 0 };
            likeCountSpan.textContent = votos.likes;
            dislikeCountSpan.textContent = votos.dislikes;

            likeBtn.addEventListener('click', () => {
                votos.likes++;
                localStorage.setItem(`votos-${juego.id}`, JSON.stringify(votos));
                likeCountSpan.textContent = votos.likes;
            });

            dislikeBtn.addEventListener('click', () => {
                votos.dislikes++;
                localStorage.setItem(`votos-${juego.id}`, JSON.stringify(votos));
                dislikeCountSpan.textContent = votos.dislikes;
            });

            const fullscreenBtn = document.getElementById('fullscreen-btn');
            const iframe = document.getElementById('game-iframe');
            
            fullscreenBtn.addEventListener('click', () => {
                if (iframe.requestFullscreen) {
                    iframe.requestFullscreen();
                } else if (iframe.mozRequestFullScreen) {
                    iframe.mozRequestFullScreen();
                } else if (iframe.webkitRequestFullscreen) {
                    iframe.webkitRequestFullscreen();
                } else if (iframe.msRequestFullscreen) {
                    iframe.msRequestFullscreen();
                }
            });
        }
    }
});