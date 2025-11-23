import React, { useState } from 'react';

// --- DATOS Y ARREGLO DE IMÁGENES ---
const maravillas = [
  { 
    nombre: "Chichén Itzá", 
    pais: "México", 
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Chichen_Itza_3.jpg/640px-Chichen_Itza_3.jpg",
    historia: "Fue una de las ciudades más importantes de la civilización maya. La pirámide de Kukulcán es famosa por el fenómeno de luz y sombra que crea una serpiente descendiendo en los equinoccios."
  },
  { 
    nombre: "Cristo Redentor", 
    pais: "Brasil", 
    img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/ab/a0/bd/o-santuario-cristo-redentor.jpg?w=900&h=-1&s=1",
    historia: "Esta estatua Art Decó de Jesús de Nazaret mide 30 metros de altura. Fue inaugurada en 1931 tras 9 años de construcción y es un símbolo mundial de paz y acogida."
  },
  { 
    nombre: "Machu Picchu", 
    pais: "Perú", 
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Machu_Picchu%2C_Peru.jpg/640px-Machu_Picchu%2C_Peru.jpg",
    historia: "La ciudad perdida de los Incas. Permaneció oculta a los ojos del mundo hasta 1911. Es considerada una obra maestra de la arquitectura y la ingeniería."
  },
  { 
    nombre: "Coliseo Romano", 
    pais: "Italia", 
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/640px-Colosseo_2020.jpg",
    historia: "El anfiteatro más grande jamás construido. Símbolo del poder del Imperio Romano, tenía capacidad para 50,000 espectadores para ver gladiadores y batallas navales simuladas."
  },
  { 
    nombre: "Taj Mahal", 
    pais: "India", 
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/640px-Taj_Mahal_%28Edited%29.jpeg",
    historia: "Más que un palacio, es una tumba. El emperador Shah Jahan lo construyó en memoria de su esposa Mumtaz Mahal. Trabajaron 20,000 obreros durante más de 20 años."
  },
  { 
    nombre: "Gran Muralla", 
    pais: "China", 
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/The_Great_Wall_of_China_at_Jinshanling-edit.jpg/640px-The_Great_Wall_of_China_at_Jinshanling-edit.jpg",
    historia: "La estructura antigua más larga del mundo (21,000 km). Fue construida para proteger al imperio chino de las invasiones de los nómadas del norte."
  },
  { 
    nombre: "Petra", 
    pais: "Jordania", 
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Treasury_petra_crop.jpeg/640px-Treasury_petra_crop.jpeg",
    historia: "La ciudad esculpida en roca. Fue la capital del antiguo reino nabateo. Su famoso 'Tesoro' es en realidad una tumba real tallada directamente en el acantilado."
  }
];

// --- PÁGINA DE INICIO (HOME) ---
export function Home() {
  const [seleccionada, setSeleccionada] = useState(null);

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Las 7 Maravillas del Mundo Moderno</h1>
      <div className="row">
        {maravillas.map((item, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card h-100 shadow-sm">
              <img src={item.img} className="card-img-top" alt={item.nombre} style={{height: "200px", objectFit: "cover"}} />
              <div className="card-body">
                <h5 className="card-title">{item.nombre}</h5>
                <p className="card-text text-muted">Ubicación: {item.pais}</p>
                <button 
                  className="btn btn-primary w-100" 
                  data-bs-toggle="modal" 
                  data-bs-target="#modalDetalle"
                  onClick={() => setSeleccionada(item)}
                >
                  Ver historia
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <div className="modal fade" id="modalDetalle" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title">{seleccionada?.nombre}</h5>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              {seleccionada && (
                <>
                  <img src={seleccionada.img} className="img-fluid rounded mb-3" alt={seleccionada.nombre} />
                  <p>{seleccionada.historia}</p>
                </>
              )}
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- PÁGINA DE HISTORIA (ABOUT) - MEJORADA ---
export function About() {
  return (
    <div className="container mt-5">
      {/* Banner Principal */}
      <div className="p-5 mb-4 bg-light rounded-3 border shadow-sm">
        <div className="container-fluid py-2">
          <h1 className="display-5 fw-bold">Historia de la Elección</h1>
          <p className="col-md-12 fs-4">
            El 7 de julio de 2007 (07/07/07) se reveló la nueva lista en una ceremonia espectacular en el Estádio da Luz, en Lisboa, Portugal.
          </p>
        </div>
      </div>

      <div className="row">
        {/* Tarjeta 1 */}
        <div className="col-md-6">
          <div className="card mb-4 border-0 shadow-sm h-100">
            <div className="card-body">
              <h3 className="card-title text-primary">🗳️ La Votación Global</h3>
              <p className="card-text">
                Fue la primera votación masiva por internet y teléfono de la historia. Se registraron más de <strong>100 millones de votos</strong>. Fue organizada por la <em>New7Wonders Foundation</em>, creada por el cineasta suizo Bernard Weber.
              </p>
            </div>
          </div>
        </div>
        
        {/* Tarjeta 2 */}
        <div className="col-md-6">
          <div className="card mb-4 border-0 shadow-sm h-100">
            <div className="card-body">
              <h3 className="card-title text-success">📜 Los Finalistas</h3>
              <p className="card-text">
                La lista original contenía más de 200 monumentos. Esta se redujo a 77, y finalmente a 21 finalistas. Entre los que quedaron fuera estuvieron la Torre Eiffel, la Estatua de la Libertad y la Acrópolis de Atenas.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Alerta Especial */}
      <div className="alert alert-warning mt-3 border-warning" role="alert">
        <h4 className="alert-heading">⚠️ El caso de las Pirámides de Giza</h4>
        <p>
          Las Pirámides de Giza (Egipto) son la única de las <strong>7 Maravillas del Mundo Antiguo</strong> que sigue en pie.
          Egipto protestó porque no le parecía justo que tuvieran que competir con monumentos modernos. 
        </p>
        <hr />
        <p className="mb-0">
          Por respeto, se les otorgó el título de <strong>"Candidata Honorífica"</strong>, manteniéndose fuera de la votación pero como parte del grupo selecto.
        </p>
      </div>
    </div>
  );
}

// --- PÁGINA DE CONTACTO (CONTACT) ---
export function Contact() {
  return (
    <div className="container mt-5" style={{maxWidth: "600px"}}>
      <h2 className="text-center mb-4">¡Vota por tu favorita!</h2>
      <form className="card p-4 shadow">
        <div className="mb-3">
          <label className="form-label">Tu Nombre</label>
          <input type="text" className="form-control" placeholder="Escribe tu nombre aquí..." />
        </div>
        <div className="mb-3">
          <label className="form-label">Selecciona una maravilla</label>
          <select className="form-select">
            {maravillas.map((m, i) => <option key={i}>{m.nombre}</option>)}
          </select>
        </div>
        <div className="mb-3">
            <label className="form-label">Comentarios adicionales</label>
            <textarea className="form-control" rows="3"></textarea>
        </div>
        <button type="button" className="btn btn-success w-100">Registrar Voto</button>
      </form>
    </div>
  );
}