/**
 * routes-data.js
 * Manages all route data for the CO2 emissions calculator
 * Responsible for storing Brazilian routes and providing data utilities
 */

const RoutesData = {
  routes: [
    { origin: "São Paulo - SP", destination: "Rio de Janeiro - RJ", distanceKm: 430 },
    { origin: "São Paulo - SP", destination: "Brasília - DF", distanceKm: 960 },
    { origin: "São Paulo - SP", destination: "Belo Horizonte - MG", distanceKm: 586 },
    { origin: "São Paulo - SP", destination: "Curitiba - PR", distanceKm: 408 },
    { origin: "São Paulo - SP", destination: "Campinas - SP", distanceKm: 100 },
    { origin: "São Paulo - SP", destination: "Santos - SP", distanceKm: 71 },
    { origin: "Rio de Janeiro - RJ", destination: "Niterói - RJ", distanceKm: 15 },
    { origin: "Rio de Janeiro - RJ", destination: "Angra dos Reis - RJ", distanceKm: 161 },
    { origin: "Belo Horizonte - MG", destination: "Brasília - DF", distanceKm: 742 },
    { origin: "Belo Horizonte - MG", destination: "Rio de Janeiro - RJ", distanceKm: 450 },
    { origin: "Brasília - DF", destination: "Goiânia - GO", distanceKm: 209 },
    { origin: "Brasília - DF", destination: "Salvador - BA", distanceKm: 1484 },
    { origin: "Curitiba - PR", destination: "Porto Alegre - RS", distanceKm: 710 },
    { origin: "Curitiba - PR", destination: "Londrina - PR", distanceKm: 368 },
    { origin: "Porto Alegre - RS", destination: "Florianópolis - SC", distanceKm: 474 },
    { origin: "Florianópolis - SC", destination: "Curitiba - PR", distanceKm: 300 },
    { origin: "Salvador - BA", destination: "Recife - PE", distanceKm: 838 },
    { origin: "Recife - PE", destination: "João Pessoa - PB", distanceKm: 125 },
    { origin: "João Pessoa - PB", destination: "Fortaleza - CE", distanceKm: 530 },
    { origin: "Fortaleza - CE", destination: "Teresina - PI", distanceKm: 543 },
    { origin: "Teresina - PI", destination: "São Luís - MA", distanceKm: 372 },
    { origin: "São Luís - MA", destination: "Belém - PA", distanceKm: 1450 },
    { origin: "Belém - PA", destination: "Manaus - AM", distanceKm: 1700 },
    { origin: "Manaus - AM", destination: "Boa Vista - RR", distanceKm: 798 },
    { origin: "Palmas - TO", destination: "Brasília - DF", distanceKm: 920 },
    { origin: "Cuiabá - MT", destination: "Brasília - DF", distanceKm: 1106 },
    { origin: "Campo Grande - MS", destination: "São Paulo - SP", distanceKm: 1237 },
    { origin: "Rio Branco - AC", destination: "Manaus - AM", distanceKm: 1234 },
    { origin: "Vitória - ES", destination: "Rio de Janeiro - RJ", distanceKm: 521 },
    { origin: "Goiânia - GO", destination: "Brasília - DF", distanceKm: 209 },
    { origin: "Londrina - PR", destination: "São Paulo - SP", distanceKm: 630 },
    { origin: "Aracaju - SE", destination: "Salvador - BA", distanceKm: 298 },
    { origin: "Maceió - AL", destination: "Recife - PE", distanceKm: 267 },
    { origin: "Blumenau - SC", destination: "Curitiba - PR", distanceKm: 382 },
    { origin: "Maringá - PR", destination: "Curitiba - PR", distanceKm: 409 },
    { origin: "Ribeirão Preto - SP", destination: "São Paulo - SP", distanceKm: 310 },
    { origin: "Sorocaba - SP", destination: "São Paulo - SP", distanceKm: 108 },
    { origin: "Jundiaí - SP", destination: "São Paulo - SP", distanceKm: 60 },
    { origin: "Guarulhos - SP", destination: "São Paulo - SP", distanceKm: 28 },
    { origin: "Campinas - SP", destination: "Rio de Janeiro - RJ", distanceKm: 510 },
  ],

  /**
   * Retrieves all unique city names from the routes dataset
   * @returns {Array} Sorted array of unique city names
   */
  getAllCities: function () {
    const cities = new Set();
    
    this.routes.forEach((route) => {
      const originCity = route.origin.split(" - ")[0];
      const destinationCity = route.destination.split(" - ")[0];
      cities.add(originCity);
      cities.add(destinationCity);
    });

    return Array.from(cities).sort();
  },

  /**
   * Finds the distance between two cities
   * Searches in both directions (origin->destination and destination->origin)
   * @param {string} city1 - First city name (with or without state abbreviation)
   * @param {string} city2 - Second city name (with or without state abbreviation)
   * @returns {number|null} Distance in kilometers, or null if route not found
   */
  findDistance: function (city1, city2) {
    if (!city1 || !city2) return null;

    // Normalize input: extract just the city name (before the dash if present)
    const normalize = (str) => str.trim().split(" - ")[0].toLowerCase();
    const normalizedCity1 = normalize(city1);
    const normalizedCity2 = normalize(city2);

    // Search in both directions
    for (const route of this.routes) {
      const originCity = normalize(route.origin);
      const destinationCity = normalize(route.destination);

      // Forward direction
      if (
        originCity === normalizedCity1 &&
        destinationCity === normalizedCity2
      ) {
        return route.distanceKm;
      }

      // Reverse direction (bidirectional route)
      if (
        originCity === normalizedCity2 &&
        destinationCity === normalizedCity1
      ) {
        return route.distanceKm;
      }
    }

    return null;
  },
};
