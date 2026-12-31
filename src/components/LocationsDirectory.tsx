import { useMemo, useState } from 'react';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { searchGoldLocations, toSriLankanInternationalPhone } from '../data/goldLocations';
import '../styles/locations.css';

export default function LocationsDirectory() {
  const [query, setQuery] = useState('');
  const matches = useMemo(() => searchGoldLocations(query), [query]);

  return <section className="locations-directory" aria-labelledby="locations-directory-title">
    <h2 id="locations-directory-title">Search location listings</h2>
    <label className="locations-search-label" htmlFor="locations-search">Search by location, city or address</label>
    <input
      className="locations-search"
      id="locations-search"
      type="search"
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      placeholder="For example, Colombo or Nawala Road"
      aria-controls="locations-directory-results"
    />
    <p className="locations-result-count" role="status" aria-live="polite">
      {matches.length} {matches.length === 1 ? 'location' : 'locations'} found
    </p>
    {matches.length > 0 ? <div className="locations-grid" id="locations-directory-results">
      {matches.map(({ name, city, address, phone }) => {
        const internationalPhone = toSriLankanInternationalPhone(phone);
        const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
        return <article className="location-card" key={name}>
          <div className="location-card-heading">
            <span className="location-card-icon" aria-hidden="true"><MapPin size={18}/></span>
            <div><h3>{name}</h3><p className="location-card-city">{city}</p></div>
          </div>
          <address>{address}</address>
          <a className="location-phone" href={`tel:${internationalPhone}`}>
            <Phone size={15} aria-hidden="true"/><span>{phone}</span>
          </a>
          <div className="location-card-actions">
            <a className="button button-dark" href={`tel:${internationalPhone}`}><Phone size={15} aria-hidden="true"/>Call</a>
            <a className="button button-outline-dark" href={directionsUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={15} aria-hidden="true"/>Get Directions<ExternalLink size={13} aria-hidden="true"/>
            </a>
          </div>
        </article>;
      })}
    </div> : <p className="locations-empty" role="status">No listings match that search. Try another location or address.</p>}
    <p className="locations-directory-note">These are directory listings. Their ownership or affiliation with Sell Gold Near Me has not been verified.</p>
  </section>;
}
