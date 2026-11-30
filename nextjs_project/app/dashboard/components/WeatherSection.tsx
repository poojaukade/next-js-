
await new Promise((resolve) => setTimeout(resolve, 1000));


type WeatherData = {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    weather_code: number;
    wind_speed_10m: number;
  };
};

export default async function WeatherSection() {
  const response = await fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=18.5204&longitude=73.8567&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=Asia%2FKolkata"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch Pune weather");
  }

  const data: WeatherData = await response.json();

  const weather = data.current;

  return (
    <div className="border rounded-lg p-6 space-y-3">
      <h3 className="text-lg font-semibold">
        Pune, Maharashtra
      </h3>

      <p className="text-4xl font-bold">
        {weather.temperature_2m}°C
      </p>

      <p>
        Feels like: {weather.apparent_temperature}°C
      </p>

      <p>
        Humidity: {weather.relative_humidity_2m}%
      </p>

      <p>
        Wind speed: {weather.wind_speed_10m} km/h
      </p>

      <p className="text-sm text-gray-500">
        Weather code: {weather.weather_code}
      </p>
    </div>
  );
}
