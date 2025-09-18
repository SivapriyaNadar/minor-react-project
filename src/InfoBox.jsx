import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox({ info }) {
  const Cloudy =
    "https://plus.unsplash.com/premium_photo-1733317236155-b0e1a2930f37?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZmV3JTIwY2xvdWRzfGVufDB8fDB8fHww";

  const hot =
    "https://images.unsplash.com/photo-1477468572316-36979010099d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29sZHxlbnwwfHwwfHx8MA%3D%3D";

  const cold =
    "https://images.unsplash.com/photo-1504370805625-d32c54b16100?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";

  const rainy =
    "https://images.unsplash.com/photo-1672442665593-d69f0314adb1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTh8fHJhaW55JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";

  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={
              info.temp == null
                ? Cloudy
                : info.humidity > 80
                ? rainy
                : info.temp > 15
                ? hot
                : cold
            }
            title="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              component={"span"}
            >
              <p>
                Temperature: {info.temp}&deg; <br />
              </p>
              <p>
                Humidity: {info.humidity}&deg; <br />
              </p>
              <p>
                Max Temperature: {info.tempMax}&deg; <br />
              </p>
              <p>
                Min Temperature: {info.tempMin}&deg; <br />
              </p>
              <p>
                The weather can be described as : <i>{info.weather}</i> and
                feels like: {info.feelsLike}&deg;
                <br />
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
