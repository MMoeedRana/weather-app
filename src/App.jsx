import axios from "axios";
import {
  CloudRain,
  Droplet,
  GlassWater,
  Search,
  Sun,
  Wind,
} from "lucide-react";
import { useState, useEffect } from "react";

function App() {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearchChange = (e) => {
    setCity(e.target.value);
  };

  const getWeatherData = async (cityName = city) => {
    if (!cityName) {
      alert("Please enter a city name");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}`
      );
      setWeatherData(response.data);
      console.log(response.data);
      setCity("");
    } catch (error) {
      setError("City not found. Please enter a valid city.");
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (main) => {
    switch (main) {
      case "Clear":
        return <Sun size={80} strokeWidth={1.5} />;
      case "Clouds":
        return <CloudRain size={80} strokeWidth={1.5} />;
      case "Rain":
        return <CloudRain size={80} strokeWidth={1.5} />;
      case "Drizzle":
        return <CloudRain size={80} strokeWidth={1.5} />;
      case "Snow":
        return <CloudRain size={80} strokeWidth={1.5} />;
      case "Thunderstorm":
        return <CloudRain size={80} strokeWidth={1.5} />;
      case "Mist":
      case "Fog":
        return <Wind size={80} strokeWidth={1.5} />;
      default:
        return <CloudRain size={80} strokeWidth={1.5} />;
    }
  };

  // const getBackgroundClass = (main) => {
  //   switch (main) {
  //     case "Clear":
  //       return "bg-gradient-to-br from-yellow-300 via-yellow-400 to-orange-500";
  //     case "Clouds":
  //       return "bg-gradient-to-br from-gray-400 via-gray-500 to-gray-700";
  //     case "Rain":
  //     case "Drizzle":
  //       return "bg-gradient-to-br from-blue-400 via-blue-600 to-gray-700";
  //     case "Thunderstorm":
  //       return "bg-gradient-to-br from-purple-700 via-gray-800 to-black";
  //     case "Snow":
  //       return "bg-gradient-to-br from-blue-100 via-blue-200 to-white";
  //     case "Mist":
  //     case "Fog":
  //       return "bg-gradient-to-br from-gray-200 via-gray-400 to-gray-600";
  //     default:
  //       return "bg-gradient-to-br from-indigo-400 via-blue-500 to-purple-600";
  //   }
  // };

  const getBackgroundClass = (main) => {
  switch (main) {
    case "Clear":
      return "bg-sunny";
    case "Clouds":
      return "bg-cloudy";
    case "Rain":
    case "Drizzle":
      return "bg-rainy";
    case "Thunderstorm":
      return "bg-thunderstorm";
    case "Snow":
      return "bg-snow";
    case "Mist":
    case "Fog":
      return "bg-fog";
    default:
      return "bg-cloudy"; // fallback
  }
};


  useEffect(() => {
    getWeatherData("Lahore");
  }, []);

  return (
    <div
      className={`relative flex justify-center items-center px-4 min-h-screen transition-all duration-700 
        ${getBackgroundClass(weatherData?.weather[0].main)}`}
    >
      <div className="max-w-5xl w-full shadow-2xl p-8 backdrop-blur-sm rounded-2xl space-y-6 border-white/20">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 relative">
          <h1 className="font-bold text-4xl text-white tracking-wide">
            WeatherNow
          </h1>
          <div className="w-full md:w-auto relative">
            <div className="flex items-center space-x-3">
              <input
                type="text"
                placeholder="Enter a city"
                value={city}
                onChange={handleSearchChange}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    getWeatherData();
                  }
                }}
                className="px-4 py-2 w-full bg-white/20 placeholder-white text-white border-2 border-white rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
              />
              <button
                className="p-3 cursor-pointer"
                onClick={() => getWeatherData()}
              >
                <Search size={28} className="text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Loader */}
        {loading && (
          <div className="flex justify-center items-center py-6">
            <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {/* Error */}
        {error && (
          <p className="text-red-200 text-center font-medium">{error}</p>
        )}

        {/* Weather display */}
        {!loading && weatherData && (
          <>
            <div className="flex flex-col md:flex-row justify-between items-center backdrop-blur-sm rounded-xl p-6 shadow-xl space-y-4 md:space-y-0">
              <div className="space-y-2 text-center md:text-left">
                <div className="flex items-start md:justify-start space-x-2">
                  <h2 className="text-7xl md:text-8xl text-white font-bold">
                    {Math.round(weatherData.main.temp - 273.15)}
                  </h2>
                  <span className="text-3xl md:text-5xl text-white">℃</span>
                </div>
                <h3 className="text-white text-xl md:text-2xl font-medium">
                  {`${weatherData.name}, ${weatherData.sys.country}`}
                </h3>
                <h4 className="text-white text-lg md:text-xl capitalize">
                  {weatherData.weather[0].main}
                </h4>
              </div>
              <div className="text-white">
                {getWeatherIcon(weatherData.weather[0].main)}
              </div>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 text-white">
              <Weathercard
                icon={<Droplet size={32} />}
                title={"Humidity"}
                value={`${weatherData.main.humidity}%`}
              />
              <Weathercard
                icon={<GlassWater size={32} />}
                title={"Pressure"}
                value={`${weatherData.main.pressure} hPa`}
              />
              <Weathercard
                icon={<Wind size={32} />}
                title={"Wind Speed"}
                value={`${weatherData.wind.speed} m/s`}
              />
              <Weathercard
                icon={<Sun size={32} />}
                title={"FeelsLike"}
                value={`${Math.round(weatherData.main.feels_like - 273.15)} ℃`}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const Weathercard = ({ icon, title, value }) => {
  return (
    <div className="backdrop-blur-sm rounded-2xl p-4 shadow-xl flex flex-col items-center space-y-2 border border-white/20 hover:scale-105 transition-transform">
      <div className="text-white">{icon}</div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-xl font-bold">{value}</p>
    </div>

  );
};

export default App;
