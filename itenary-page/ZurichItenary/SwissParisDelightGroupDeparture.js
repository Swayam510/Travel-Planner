// Generic flight API fetch template
async function fetchFlightDetails(origin, destination, date) {
  const apiUrl = 'https://api.example.com/flights'; // Replace with your API endpoint
  const params = new URLSearchParams({
    origin: origin,
    destination: destination,
    date: date
  });

  try {
    const response = await fetch(`${apiUrl}?${params}`, {
      method: 'GET',
      headers: {
        'Authorization': 'Bearer YOUR_API_KEY', // Replace with your API key if needed
        'Content-Type': 'application/json'
      }
    });
    const data = await response.json();
    if (data.flights && data.flights.length > 0) {
      const flight = data.flights[0];
      return `
        <div class="flight-details">
          <strong>${flight.airline}</strong> ${flight.flight_number}<br>
          Departure: ${flight.departure_time} (${flight.origin})<br>
          Arrival: ${flight.arrival_time} (${flight.destination})
        </div>
      `;
    } else {
      return '<div class="flight-details">No flights found for this route/date.</div>';
    }
  } catch (error) {
    return `<div class="flight-details">Error fetching flight data.</div>`;
  }
}
// Swiss Paris Delight Group Departure Itinerary Data
const trip = {
  title: "Swiss Paris Delight Group Departure",
  days: [
    {
      name: "Day 1",
      travel: { mode: "flight", from: "New Delhi", to: "Zurich", time: "09:40 - 15:40" },
      resort: { name: "Hotel Zurich Central", location: "Zurich City Center", image: "https://images.unsplash.com/photo-1546072921-51e1a830f091?w=300" },
      activities: ["Arrival & Check-in", "Evening walk at Bahnhofstrasse"]
    },
    {
      name: "Day 2",
      travel: { mode: "train", from: "Zurich", to: "Engelberg", time: "08:00 - 10:00" },
      resort: { name: "Engelberg Mountain Resort", location: "Engelberg", image: "https://images.unsplash.com/photo-1546072921-51e1a830f091?w=301" },
      activities: ["Mount Titlis Excursion", "Cable Car Ride"]
    },
    {
      name: "Day 3",
      travel: { mode: "bus", from: "Engelberg", to: "Paris", time: "07:00 - 15:00" },
      resort: { name: "Paris City Hotel", location: "Paris", image: "https://images.unsplash.com/photo-1546072921-51e1a830f091?w=302" },
      activities: ["Eiffel Tower Visit", "Seine River Cruise"]
    },
    {
      name: "Day 4",
      travel: null,
      resort: { name: "Paris City Hotel", location: "Paris", image: "https://images.unsplash.com/photo-1546072921-51e1a830f091?w=302" },
      activities: ["Louvre Museum", "Montmartre Tour"]
    },
    {
      name: "Day 5",
      travel: { mode: "flight", from: "Paris", to: "Zurich", time: "10:00 - 12:00" },
      resort: { name: "Hotel Zurich Central", location: "Zurich City Center", image: "https://images.unsplash.com/photo-1546072921-51e1a830f091?w=303" },
      activities: ["Shopping in Zurich", "Farewell Dinner"]
    }
  ]
};

const travelIcons = {
  flight: '<i class="fa-solid fa-plane"></i>',
  train: '<i class="fa-solid fa-train"></i>',
  bus: '<i class="fa-solid fa-bus"></i>',
  car: '<i class="fa-solid fa-car"></i>'
};

function renderSidebar(days) {
  const sidebar = document.getElementById('sidebar-days');
  sidebar.innerHTML = '';
  days.forEach((day, idx) => {
    const li = document.createElement('li');
    li.textContent = day.name;
    li.dataset.dayIdx = idx;
    li.className = idx === 0 ? 'active' : '';
    li.addEventListener('click', () => {
      document.querySelectorAll('.sidebar-days li').forEach(el => el.classList.remove('active'));
      li.classList.add('active');
      showDaySection(idx);
    });
    sidebar.appendChild(li);
  });
}

function showDaySection(dayIdx) {
  const main = document.getElementById('itenary-main');
  const day = trip.days[dayIdx];
  main.innerHTML = `
    <div class="package-title-main">${trip.title}</div>
    <div class="day-section">
      <div class="day-title">${day.name}</div>
      <div class="section-block">
        <div class="section-title">Travel Mode</div>
        <div id="travel-mode-section">
          ${day.travel ? `<div class="travel-mode">${travelIcons[day.travel.mode]} <span>${day.travel.mode.toUpperCase()} from ${day.travel.from} to ${day.travel.to} (${day.travel.time})</span></div>` : '<div class="travel-mode">No travel for this day</div>'}
        </div>
      </div>
      <hr class="section-divider">
      <div class="section-block">
        <div class="section-title">Resort</div>
        <div class="resort-card">
          <img class="resort-image" src="${day.resort.image}" alt="${day.resort.name}">
          <div class="resort-details">
            <div class="resort-title">${day.resort.name}</div>
            <div class="resort-location"><i class="fa-solid fa-location-dot"></i> ${day.resort.location}</div>
          </div>
        </div>
      </div>
      <hr class="section-divider">
      <div class="section-block">
        <div class="section-title">Activities</div>
        <ul class="activity-list">
          ${day.activities.map(act => `<li>${act}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;

  // If travel mode is flight, fetch real flight details
  if (day.travel && day.travel.mode === 'flight') {
    // Example: use static date for demo, replace with real date if available
    fetchFlightDetails(day.travel.from, day.travel.to, '2025-11-02').then(html => {
      document.getElementById('travel-mode-section').innerHTML += html;
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderSidebar(trip.days);
  showDaySection(0);
});
