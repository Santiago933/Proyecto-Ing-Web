// Datos locales (fallback)
const mascotasLocal = [
	{ id: 1, nombre: "Rocky", edad: "Adulto", especie: "Perro", foto: "img/mascotas/perro1.jpg", historia: "Cariñoso y protector." },
	{ id: 2, nombre: "Luna", edad: "Cachorro", especie: "Gato", foto: "img/mascotas/gato1.jpg", historia: "Juguetona y curiosa." },
	{ id: 3, nombre: "Max", edad: "Adulto", especie: "Perro", foto: "img/mascotas/perro2.jpg", historia: "Tranquilo y leal." },
	{ id: 4, nombre: "Mia", edad: "Cachorro", especie: "Gato", foto: "img/mascotas/gato2.jpg", historia: "Cariñosa y activa." }
  ];
  
  // Obtener sesión
  let usuario = JSON.parse(localStorage.getItem("usuario") || "null");
  
  // Render de usuario
  function renderUser() {
	const link = document.getElementById("user-session");
	if (!link) return;
	if (usuario) {
	  link.textContent = `Hola, ${usuario.name}`;
	  link.href = "#";
	  link.addEventListener("click", () => {
		if (confirm("¿Cerrar sesión?")) {
		  localStorage.removeItem("usuario");
		  window.location.href = "index.html";
		}
	  });
	}
  }
  renderUser();
  
  // Cargar catálogo
  async function cargarMascotas() {
	let mascotas = mascotasLocal;
	const catalog = document.getElementById("catalog");
	const empty = document.getElementById("empty-state");
	if (!catalog) return;
  
	function mostrar(lista) {
	  catalog.innerHTML = "";
	  if (lista.length === 0) {
		empty.classList.remove("hidden");
		return;
	  }
	  empty.classList.add("hidden");
	  lista.forEach(m => {
		const card = document.createElement("div");
		card.className = "card";
		card.innerHTML = `
		  <img src="${m.foto}" alt="${m.nombre}">
		  <h3>${m.nombre}</h3>
		  <p>${m.especie} - ${m.edad}</p>
		  <a href="perfil.html?id=${m.id}">Ver perfil</a>
		`;
		catalog.appendChild(card);
	  });
	}
  
	mostrar(mascotas);
  
	// Filtros
	const search = document.getElementById("search");
	const species = document.getElementById("species");
	const age = document.getElementById("age");
	[search, species, age].forEach(input => {
	  input?.addEventListener("input", () => {
		const text = search.value.toLowerCase();
		const sp = species.value;
		const ag = age.value;
		const filtradas = mascotas.filter(m =>
		  m.nombre.toLowerCase().includes(text) &&
		  (sp === "" || m.especie === sp) &&
		  (ag === "" || m.edad === ag)
		);
		mostrar(filtradas);
	  });
	});
  }
  cargarMascotas();
  
  // Perfil
  function cargarPerfil() {
	const cont = document.getElementById("pet-profile");
	if (!cont) return;
	const params = new URLSearchParams(window.location.search);
	const id = parseInt(params.get("id"));
	const pet = mascotasLocal.find(m => m.id === id);
	if (!pet) {
	  cont.innerHTML = "<p>Mascota no encontrada.</p>";
	  return;
	}
	cont.innerHTML = `
	  <img src="${pet.foto}" alt="${pet.nombre}">
	  <h2>${pet.nombre}</h2>
	  <p>${pet.especie} - ${pet.edad}</p>
	  <p>${pet.historia}</p>
	  <button id="adopt-btn">Solicitar adopción</button>
	`;
	document.getElementById("adopt-btn").addEventListener("click", () => {
	  if (!usuario) {
		alert("Debes iniciar sesión para adoptar.");
		window.location.href = "login.html";
	  } else {
		alert("Solicitud de adopción enviada. Te contactaremos pronto.");
	  }
	});
  }
  cargarPerfil();
  
  // Login/Registro
  document.querySelector(".login-form")?.addEventListener("submit", e => {
	e.preventDefault();
	const email = document.getElementById("login-email").value;
	localStorage.setItem("usuario", JSON.stringify({ name: email.split("@")[0], email }));
	window.location.href = "index.html";
  });
  document.querySelector(".register-form")?.addEventListener("submit", e => {
	e.preventDefault();
	const name = document.getElementById("register-name").value;
	const email = document.getElementById("register-email").value;
	localStorage.setItem("usuario", JSON.stringify({ name, email }));
	window.location.href = "index.html";
  });
  