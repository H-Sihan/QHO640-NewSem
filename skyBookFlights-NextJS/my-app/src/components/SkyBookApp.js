'use client';
import { useState } from 'react';
import flightData from '@/data/flights';
import SearchForm from './SearchForm';
import FlightList from './FlightList';
export default function SkyBookApp() {
  const [search, setSearch] = useState({ from: '', to: '' });
  function matches(city, searchText) {
    const text = searchText.trim().toLowerCase();
    return text === '' || city.toLowerCase() === text;
  }

  const results = flightData.filter((flight) =>
    matches(flight.from, search.from) &&
    matches(flight.to, search.to)
  );
  function selectFlight(flight) {
    alert(`You chose flight ${flight.flightNo}`);
  }
  return (
    <>
      <header><h1>SkyBook Flights</h1></header>
      <main>
        <SearchForm onSearch={setSearch} />
        <FlightList flights={results} onSelect={selectFlight} />
      </main>
    </>
  );
}
