const carsData = [
  {
    id: 'tesla-s',
    name: 'Tesla Model S Plaid',
    category: 'Electric',
    price: 150,
    fuel: 'Electric',
    transmission: 'Automatic',
    seating: '5 Seats',
    availability: 'Available',
    image: 'images/tesla.png',
    featured: true,
    rating: 4.9,
    description: 'Experience the future of driving with the Tesla Model S Plaid. Delivering instantaneous torque, unmatched acceleration, and an ultra-modern interactive cockpit. Perfect for eco-conscious luxury seekers.'
  },
  {
    id: 'porsche-911',
    name: 'Porsche 911 Carrera S',
    category: 'Sports',
    price: 250,
    fuel: 'Petrol',
    transmission: 'Automatic',
    seating: '4 Seats',
    availability: 'Available',
    image: 'images/porsche.png',
    featured: true,
    rating: 5.0,
    description: 'The definitive sports car. The Porsche 911 Carrera S combines timeless design with race-bred performance, responsive handling, and a thrilling exhaust note that commands attention.'
  },
  {
    id: 'range-rover',
    name: 'Range Rover Autobiography',
    category: 'SUV',
    price: 180,
    fuel: 'Diesel',
    transmission: 'Automatic',
    seating: '7 Seats',
    availability: 'Available',
    image: 'images/rangerover.png',
    featured: true,
    rating: 4.8,
    description: 'Uncompromising luxury meets exceptional capability. The Range Rover Autobiography offers an elevated driving position, executive second-row comfort, and legendary terrain capability.'
  },
  {
    id: 'mustang-gt',
    name: 'Ford Mustang GT',
    category: 'Sports',
    price: 130,
    fuel: 'Petrol',
    transmission: 'Manual',
    seating: '4 Seats',
    availability: 'Rented',
    image: 'images/porsche.png', // Fallback to Porsche image
    featured: false,
    rating: 4.7,
    description: 'An American legend. With a roaring V8 engine and retro-modern muscle car styling, the Mustang GT offers raw performance and high levels of street presence.'
  },
  {
    id: 'bmw-i7',
    name: 'BMW i7 xDrive60',
    category: 'Luxury',
    price: 220,
    fuel: 'Electric',
    transmission: 'Automatic',
    seating: '5 Seats',
    availability: 'Available',
    image: 'images/tesla.png', // Fallback to Tesla
    featured: false,
    rating: 4.9,
    description: 'The pinnacle of BMW electric luxury. Features an elegant exterior design, a cinema-like rear-screen experience, and whisper-quiet ride comfort.'
  },
  {
    id: 'audi-q8',
    name: 'Audi Q8 E-Tron',
    category: 'SUV',
    price: 160,
    fuel: 'Electric',
    transmission: 'Automatic',
    seating: '5 Seats',
    availability: 'Available',
    image: 'images/rangerover.png', // Fallback to Rover
    featured: false,
    rating: 4.6,
    description: 'A progressive SUV with sleek lines and electric performance. Offers a spacious high-tech interior, exceptional safety features, and robust all-weather traction.'
  }
];

// Helper to get cars
function getAllCars() {
  return carsData;
}

// Save/get current selected car for booking
function setSelectedCar(carId) {
  localStorage.setItem('selectedCarId', carId);
}

function getSelectedCar() {
  const id = localStorage.getItem('selectedCarId');
  return carsData.find(c => c.id === id) || carsData[0];
}
