import { useState } from 'react';

const initial = [
  { id: 1, name: 'Ooty', location: 'Tamil Nadu', budget: 12000 },
  { id: 2, name: 'Goa', location: 'Goa', budget: 18000 },
  { id: 3, name: 'Munnar', location: 'Kerala', budget: 15000 },
];

export default function App() {
  const [places, setPlaces] = useState(initial);
  const [search, setSearch] = useState('');
  const [name, setName] = useState('');
  const visible = places.filter(place => `${place.name} ${place.location}`.toLowerCase().includes(search.toLowerCase()));
  function addDestination(event) {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;
    setPlaces(current => [...current, { id: Date.now(), name: cleanName, location: 'New destination', budget: 0 }]);
    setName('');
  }
  return <main><header><span>✈</span> TravelMate <small>React UI lab</small></header><section className="hero"><p>EXPERIMENT 01 · REACT</p><h1>Find your next escape.</h1><label>Search destinations<input value={search} onChange={event => setSearch(event.target.value)} placeholder="Try Ooty or Kerala" /></label></section><section><h2>Popular destinations</h2><div className="cards">{visible.map(place => <article key={place.id}><span>✦ Explore</span><h3>{place.name}</h3><p>{place.location}</p><strong>From ₹{place.budget.toLocaleString('en-IN')}</strong></article>)}</div>{visible.length === 0 && <p>No destinations match your search.</p>}</section><section className="add"><h2>Add a destination</h2><form onSubmit={addDestination}><input required value={name} onChange={event => setName(event.target.value)} placeholder="Destination name" /><button>Add destination</button></form></section></main>;
}
