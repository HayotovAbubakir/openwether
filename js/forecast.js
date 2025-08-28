const KEY = "5a8033c17a48f0358513cee0de755bf2";

const getData = async (city) => {
  const base = "https://api.openweathermap.org/data/2.5/weather";
  const query = `?q=${city}&units=metric&appid=${KEY}`;

  const request = await fetch(base + query);
  const data = await request.json();
  return data;
};
