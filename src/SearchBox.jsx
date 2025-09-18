import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import "./SearchBox.css";
import { API_URL, API_KEY } from "./keys.env";
import { useState } from "react";

export default function SearchBox({ updateInfo }) {
  let [city, setCity] = useState("");
  let [error, setError] = useState(false);

  let getWeatherInfo = async () => {
    try {
      let res = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      let jsonRes = await res.json();
      console.log(jsonRes);
      let result = {
        temp: jsonRes.main.temp,
        tempMin: jsonRes.main.temp_min,
        tempMax: jsonRes.main.temp_max,
        humidity: jsonRes.main.humidity,
        feelsLike: jsonRes.main.feels_like,
        weather: jsonRes.weather[0].description,
        city: jsonRes.name,
      };
      console.log(result);
      return result;
    } catch (err) {
      throw err;
    }
  };

  let handleSearch = (event) => {
    setCity(event.target.value);
    console.log(event.target.value);
  };

  let handleSubmit = async (event) => {
    try {
      event.preventDefault();
      console.log(city);
      setCity("");
      let newInfo = await getWeatherInfo();
      updateInfo(newInfo);
    } catch (err) {
      setError(true);
    }
  };

  return (
    <div className="SearchBox">
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="Search weather by city"
          variant="outlined"
          size="small"
          required
          value={city}
          onChange={handleSearch}
        />
        &nbsp;&nbsp;&nbsp;&nbsp;
        <Button
          variant="outlined"
          color="success"
          type="submit"
          endIcon={<SearchIcon />}
        >
          Search
        </Button>
        <br></br>
        <br></br>
        {error && <p>No such place in our API</p>}
      </form>
    </div>
  );
}
