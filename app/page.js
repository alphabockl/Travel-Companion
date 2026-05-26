"use client";

import { useState } from "react";

const QUICK_COUNTRIES = ["France", "Canada", "Japan", "Sierra Leone"];

export default function Home() {
  const [country, setCountry] = useState("");
  const [countryData, setCountryData] = useState(null);
  const [weather, setWeather] = useState(null);
  const [exchangeRate, setExchangeRate] = useState(null);

  async function searchCountry(name) {
    const query = name ?? country;

    const res = await fetch(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(query)}`
    );

    const data = await res.json();

    const countryInfo = data[0];

    setCountryData(countryInfo);

    const currencyCode =
      Object.keys(countryInfo.currencies)[0];

    const currencyRes = await fetch(
      `https://api.frankfurter.app/latest?from=USD&to=${currencyCode}`
    );

    const currencyData = await currencyRes.json();

    setExchangeRate(
      currencyData.rates[currencyCode]
    );

    const lat = countryInfo.capitalInfo.latlng[0];
    const lon = countryInfo.capitalInfo.latlng[1];

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
    );

    const weatherData = await weatherRes.json();

    setWeather(weatherData.current_weather);
  }

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-4xl font-bold mb-6">
        Travel Companion
      </h1>

      <input
        type="text"
        placeholder="Enter a country"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        className="border p-3 rounded w-full max-w-md"
      />

      <button
        type="button"
        onClick={() => searchCountry()}
        className="bg-blue-500 text-white px-4 py-2 rounded mt-4"
      >
        Search
      </button>

      <div className="flex flex-wrap gap-2 mt-4 max-w-md">
        {QUICK_COUNTRIES.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => {
              setCountry(name);
              searchCountry(name);
            }}
            className="border px-3 py-1 rounded text-sm hover:bg-zinc-100"
          >
            {name}
          </button>
        ))}
      </div>

      {countryData && (
        <div className="mt-8 border p-4 rounded">
          <img
            src={countryData.flags.png}
            alt={countryData.name.common}
            width="150"
          />

          <h2 className="text-2xl font-bold mt-4">
            {countryData.name.common}
          </h2>

          <p>
            Capital: {countryData.capital?.[0]}
          </p>

          <p>
            Population: {countryData.population}
          </p>

          {exchangeRate != null && countryData.currencies && (
            <div className="mt-4">
              <h3 className="font-bold">
                Exchange Rate
              </h3>
              <p>
                1 USD = {exchangeRate}{" "}
                {Object.keys(countryData.currencies)[0]}
              </p>
            </div>
          )}

          {weather && (
            <div className="mt-4">
              <h3 className="font-bold">
                Weather
              </h3>

              <p>
                Temperature: {weather.temperature}°C
              </p>

              <p>
                Wind Speed: {weather.windspeed}
              </p>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
