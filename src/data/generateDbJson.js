// src/data/generateDbJson.js

const STATES_AND_CITIES = {
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Thane", "Chhatrapati Sambhajinagar", "Solapur", "Kolhapur", "Amravati", "Nanded"],
  "Karnataka": ["Bengaluru", "Mysuru", "Hubballi", "Mangaluru", "Belagavi", "Davanagere", "Ballari", "Vijayapura", "Shivamogga", "Tumakuru"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli", "Erode", "Vellore", "Thanjavur", "Dindigul"],
  "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Khammam", "Karimnagar", "Ramagundam", "Mahbubnagar"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Junagadh", "Gandhinagar"],
  "Delhi NCR": ["New Delhi", "Noida", "Gurugram", "Ghaziabad", "Faridabad"],
  "Kerala": ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Kollam", "Palakkad", "Alappuzha", "Kannur"],
  "Punjab": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali", "Pathankot"],
  "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner", "Ajmer", "Bhilwara", "Alwar"],
  "Uttar Pradesh": ["Lucknow", "Kanpur", "Varanasi", "Agra", "Meerut", "Prayagraj", "Bareilly", "Aligarh", "Gorakhpur"],
  "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Siliguri", "Asansol", "Kharagpur", "Bardhaman"],
  "Bihar": ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga"],
  "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur"],
  "Assam": ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon"],
  "Goa": ["Panaji", "Margao", "Vasco da Gama", "Mapusa"],
  "Jammu & Kashmir": ["Srinagar", "Jammu", "Anantnag"],
  "Uttarakhand": ["Dehradun", "Haridwar", "Roorkee", "Haldwani"],
  "Himachal Pradesh": ["Shimla", "Dharamshala", "Mandi", "Solan"]
};

const LANGUAGES = ['Hindi', 'English', 'Tamil', 'Telugu', 'Malayalam', 'Kannada', 'Marathi', 'Bengali', 'Punjabi'];
const GENRES = ['Action', 'Drama', 'Comedy', 'Thriller', 'Romance', 'Sci-Fi', 'Horror', 'Adventure'];
const THEATRE_CHAINS = ['PVR Cinemas', 'INOX', 'Cinepolis', 'Miraj Cinemas', 'Carnival Cinemas', 'Asian Cinemas', 'MovieMax'];
const SHOW_TIMES = ['09:30 AM', '12:45 PM', '04:15 PM', '07:30 PM', '10:45 PM'];

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export function buildCompleteBmsDataset() {
  // 1. CITIES (130+ Cities)
  const cities = [];
  let cityId = 1;
  Object.entries(STATES_AND_CITIES).forEach(([state, cityList]) => {
    cityList.forEach((cityName) => {
      cities.push({
        id: `city_${cityId++}`,
        name: cityName,
        state: state,
        isPopular: ['Mumbai', 'Bengaluru', 'Delhi NCR', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata'].includes(cityName)
      });
    });
  });

  // 2. CAST (600 Records)
  const cast = Array.from({ length: 600 }, (_, i) => ({
    id: `cast_${i + 1}`,
    name: `Actor ${i + 1}`,
    role: 'Actor',
    imageUrl: `https://i.pravatar.cc/150?u=cast_${i + 1}`
  }));

  // 3. CREW (400 Records)
  const crew = Array.from({ length: 400 }, (_, i) => ({
    id: `crew_${i + 1}`,
    name: `Crew Member ${i + 1}`,
    role: getRandom(['Director', 'Producer', 'Music Director', 'Cinematographer', 'Writer']),
    imageUrl: `https://i.pravatar.cc/150?u=crew_${i + 1}`
  }));

  // 4. MOVIES (90 Records)
  const movies = Array.from({ length: 90 }, (_, i) => ({
    id: `movie_${i + 1}`,
    title: `Indian Blockbuster ${i + 1}`,
    languages: [getRandom(LANGUAGES), getRandom(LANGUAGES)],
    genres: [getRandom(GENRES), getRandom(GENRES)],
    rating: (Math.random() * 3.5 + 6.5).toFixed(1),
    votesCount: getRandomInt(2000, 250000),
    durationMinutes: getRandomInt(100, 175),
    certificate: getRandom(['U', 'UA', 'A']),
    // Poster / banner images (multiple sizes) - replace seeds with real poster IDs if available
    posterUrl: `https://picsum.photos/seed/movie_${i + 1}/300/450`,
    posterSmall: `https://picsum.photos/seed/movie_${i + 1}/200/300`,
    posterLarge: `https://picsum.photos/seed/movie_${i + 1}/600/900`,
    thumbnail: `https://picsum.photos/seed/movie_thumb_${i + 1}/112/168`,
    bannerUrl: `https://picsum.photos/seed/banner_${i + 1}/1200/400`,
    images: {
      poster: {
        small: `https://picsum.photos/seed/movie_${i + 1}/200/300`,
        medium: `https://picsum.photos/seed/movie_${i + 1}/300/450`,
        large: `https://picsum.photos/seed/movie_${i + 1}/600/900`
      },
      thumbnail: `https://picsum.photos/seed/movie_thumb_${i + 1}/112/168`,
      banner: `https://picsum.photos/seed/banner_${i + 1}/1200/400`
    },
    castIds: [`cast_${getRandomInt(1, 600)}`, `cast_${getRandomInt(1, 600)}`],
    crewIds: [`crew_${getRandomInt(1, 400)}`]
  }));

  // 5. THEATRES (300 Records) & SCREENS (900 Records)
  const theatres = [];
  const screens = [];
  let screenCounter = 1;

  for (let i = 1; i <= 300; i++) {
    const city = getRandom(cities);
    const chain = getRandom(THEATRE_CHAINS);
    const theatreId = `theatre_${i}`;

    theatres.push({
      id: theatreId,
      name: `${chain}: Location ${i}`,
      chain: chain,
      cityId: city.id,
      cityName: city.name,
      totalScreens: 3
    });

    for (let s = 1; s <= 3; s++) {
      screens.push({
        id: `screen_${screenCounter++}`,
        theatreId: theatreId,
        screenName: `Screen ${s}`,
        totalSeats: 180
      });
    }
  }

  // 6. SHOWS (~9,000 Records)
  const shows = [];
  let showCounter = 1;
  screens.forEach((screen) => {
    SHOW_TIMES.forEach((time) => {
      const movie = getRandom(movies);
      shows.push({
        id: `show_${showCounter++}`,
        movieId: movie.id,
        movieTitle: movie.title,
        theatreId: screen.theatreId,
        screenId: screen.id,
        showTime: time,
        format: getRandom(['2D', '3D', 'IMAX 3D', '4DX']),
        language: getRandom(movie.languages),
        price: getRandom([180, 220, 280, 350, 450, 600])
      });
    });
  });

  // 7. FOOD MENU (500 Items)
  const foodMenu = Array.from({ length: 500 }, (_, i) => ({
    id: `food_${i + 1}`,
    name: `Food Item ${i + 1}`,
    category: getRandom(['Popcorn', 'Beverages', 'Combos', 'Snacks', 'Hot Food', 'Desserts']),
    price: getRandomInt(120, 550),
    imageUrl: `https://picsum.photos/seed/food_${i + 1}/200/200`
  }));

  // 8. EVENTS (500 Items)
  const events = Array.from({ length: 500 }, (_, i) => ({
    id: `event_${i + 1}`,
    title: `Live Event ${i + 1}`,
    category: getRandom(['Comedy', 'Music', 'Workshops', 'Exhibitions']),
    cityId: getRandom(cities).id,
    priceStartingFrom: getRandomInt(499, 2999),
    bannerUrl: `https://picsum.photos/seed/event_${i + 1}/600/300`
  }));

  // 9. REVIEWS (2,000 Items)
  const reviews = Array.from({ length: 2000 }, (_, i) => ({
    id: `review_${i + 1}`,
    movieId: `movie_${getRandomInt(1, 90)}`,
    userName: `User ${getRandomInt(1, 5000)}`,
    rating: (Math.random() * 4 + 6).toFixed(1),
    comment: "Awesome movie experience!"
  }));

  // Return the complete db.json object
  return {
    cities,
    cast,
    crew,
    movies,
    theatres,
    screens,
    shows,
    foodMenu,
    events,
    reviews
  };
}