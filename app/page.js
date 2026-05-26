"use client";

import { useState } from "react";

const QUICK_COUNTRIES = ["France", "Canada", "Japan", "Sierra Leone"];

const cuisineMap = {
  France: "French",
  Italy: "Italian",
  Canada: "Canadian",
  China: "Chinese",
  India: "Indian",
  Japan: "Japanese",
  Morocco: "Moroccan",
  Croatia: "Croatian",
};

export default function Home() {
  const [country, setCountry] = useState("");
  const [countryData, setCountryData] = useState(null);
  const [weather, setWeather] = useState(null);
  const [exchangeRate, setExchangeRate] = useState(null);
  const [meals, setMeals] = useState([]);

  async function searchCountry(name) {
    const query = name ?? country;

    const res = await fetch(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(query)}`
    );

    const data = await res.json();

    const countryInfo = data[0];

    setCountryData(countryInfo);
    setMeals([]);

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

    const area =
      cuisineMap[countryInfo.name.common];

    if (area) {
      const mealsRes = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
      );

      const mealsData = await mealsRes.json();

      setMeals(mealsData.meals || []);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto">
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
        <div className="mt-8 border p-4 rounded bg-white">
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

          {exchangeRate && (
            <div className="mt-4">
              <h3 className="font-bold">
                Currency
              </h3>

              <p>
                1 USD = {exchangeRate}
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

      {meals.length > 0 && (
        <div className="mt-8">
          <h3 className="text-xl font-bold">
            Popular Meals
          </h3>

          <div className="grid grid-cols-2 gap-4 mt-4">
            {meals.slice(0, 6).map((meal) => (
              <div
                key={meal.idMeal}
                className="border p-2 rounded bg-white"
              >
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                />

                <p>{meal.strMeal}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      </div>
    </main>
  );
}
