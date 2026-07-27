import React, { useState } from 'react';

function FlightSearch() {
  const [origen, setOrigen] = useState('');
  const [destino, setDestino] = useState('');
  const [fechaIda, setFechaIda] = useState('');
  const [pasajeros, setPasajeros] = useState(1);

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Buscando vuelos de ${origen} a ${destino}`);
  };

  return (
    <div>
      <h2>Búsqueda de Vuelos</h2>
      <form onSubmit={handleSearch}>
        <input type="text" placeholder="Origen" value={origen} onChange={(e) => setOrigen(e.target.value)} required />
        <input type="text" placeholder="Destino" value={destino} onChange={(e) => setDestino(e.target.value)} required />
        <input type="date" value={fechaIda} onChange={(e) => setFechaIda(e.target.value)} required />
        <input type="number" min="1" value={pasajeros} onChange={(e) => setPasajeros(e.target.value)} />
        <button type="submit">Buscar vuelos</button>
      </form>
    </div>
  );
}

export default FlightSearch; 
