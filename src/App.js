import React, { useState } from 'react';
import "./App.css"

function App(){    //this is a component to display weather information based on user input city name(App()=all the screen content)//
  const [city, setCity] = useState(''); // city -user input city name and setCity-to the change the city value//
  const [weather, setWeather] = useState(null);//Weather -to incoming  weather data from api and setweather- to save weather data//

  const ApiKey = "5052db38595f489256ada5097e015cb7";//api key//


  const getWeather = async () =>{     //this function is run when user click the button //
  
    if(!city) return; //to checking city is empty or not//

    const response = await fetch(  //api call//
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${ApiKey}&units=metric`
    );
    
    const data = await response.json();//and response to json formate and converted into object//
    setWeather(data);//and save weather data into state//
  
  };


 return(  // display the content on the screen (ui part)//
   <div className="app">
      <h1>Weather</h1>
      <div className="input-group">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>
      {weather && weather.main && (
        <div className="weather-info">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Weather: {weather.weather[0].description}</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

export default App;
