$(function () {
  const data = [
    {
      location: "Tuscany, Italy",
      temperature: "76°F",
      wind: "5 mph",
      direction: "270°",
      coordinates: "43.5482° N, 10.6506° W",
      image:"https://www.datocms-assets.com/128889/1745433311-25718_large-1500-x-1500.jpg?fit=max&h=1200&w=1000"
    },
    {
      location: "Naples, Florida",
      temperature: "85°F",
      wind: "10 mph",
      direction: "90°",
      coordinates: "26.1420° N, 81.7948° W",
      image:"https://www.datocms-assets.com/128889/1743207922-dji_0892-1.jpg?fit=max&h=1200&w=1000"
    },
    {
      location: "Big Sky, Montana",
      temperature: "68°F",
      wind: "6 mph",
      direction: "180°",
      coordinates: "45.2611° N, 111.3080° W",
      image:"https://www.datocms-assets.com/128889/1726232913-paesaggio_tappainer_2022-copy.jpeg?fit=max&h=1200&w=1000"
    },
    {
      location: "Guanacaste, Costa Rica",
      temperature: "82°F",
      wind: "9 mph",
      direction: "160°",
      coordinates: "10.5200° N, 85.3550° W",
      image:"https://www.datocms-assets.com/128889/1749834672-binyan_hhc3121_wardvillageblocke_s020_ext_superman_final5000.jpg?fit=max&h=1200&w=1000"
    },
    {
      location: "Jupiter Island, Florida",
      temperature: "86°F",
      wind: "7 mph",
      direction: "90°",
      coordinates: "27.0167° N, 80.1130° W",
      image:"https://www.datocms-assets.com/128889/1742426220-horseback.jpg?fit=max&h=1200&w=1000"
    }
  ];

  let index = 0;

  function updateDisplay(d) {
    $("#temp").text(d.temperature);
    $("#wind").text(d.wind);
    $("#direction").text(d.direction);
    $("#location-name").text(d.location);
    $("#coordinates").text(d.coordinates);
    $("#location-image").attr("src", d.image);
  }

  // Initial display
  updateDisplay(data[index]);

  // Button handlers
  $("#nextBtn").on("click", function () {
    index = (index + 1) % data.length;
    updateDisplay(data[index]);
  });

  $("#prevBtn").on("click", function () {
    index = (index - 1 + data.length) % data.length;
    updateDisplay(data[index]);
  });
});
