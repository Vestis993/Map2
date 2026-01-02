const map = L.map('map').setView([20, 0], 2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19
}).addTo(map);

const points = [
  {
    lat: 48.8566,
    lng: 2.3522,
    img: 'images/paris.jpg',
    title: 'Париж'
  },
  {
    lat: 40.7128,
    lng: -74.0060,
    img: 'images/newyork.jpg',
    title: 'Нью-Йорк'
  }
];

points.forEach(p => {
  L.marker([p.lat, p.lng]).addTo(map)
    .bindPopup(`
      <h3>${p.title}</h3>
      <img src="${p.img}" width="200">
    `);
});