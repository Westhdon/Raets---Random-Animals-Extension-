const imageEl = document.getElementById('petImage');
const loadingEl = document.getElementById('loading');
const animalTypeEl = document.getElementById('animalType');
const countdownEl = document.getElementById('countdown');

let countdownValue = 5;
let countdownInterval;

// Free APIs for cute animals
const ANIMALS = [
  {
    name: 'Cat',
    emoji: '🐱',
    api: 'https://api.thecatapi.com/v1/images/search',
    getUrl: (data) => data[0].url
  },
  {
    name: 'Dog',
    emoji: '🐶',
    api: 'https://dog.ceo/api/breeds/image/random',
    getUrl: (data) => data.message
  },
  {
    name: 'Fox',
    emoji: '🦊',
    api: 'https://randomfox.ca/floof/',
    getUrl: (data) => data.image
  },
  {
    name: 'Duck',
    emoji: '🦆',
    api: 'https://random-d.uk/api/random',
    getUrl: (data) => data.url
  },
  {
    name: 'Shiba',
    emoji: '🐕',
    api: 'https://shibe.online/api/shibes?count=1',
    getUrl: (data) => data[0]
  }
];

async function getRandomImage() {
  const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  
  try {
    animalTypeEl.textContent = `${animal.emoji} ${animal.name} Time!`;
    const response = await fetch(animal.api);
    const data = await response.json();
    return animal.getUrl(data);
  } catch (error) {
    console.error('Error fetching image:', error);
    // Try again with a different animal
    return getRandomImage();
  }
}

async function loadAndShowImage() {
  // Fade out current image
  imageEl.classList.remove('visible');
  loadingEl.style.display = 'block';
  
  // Get new image
  const imageUrl = await getRandomImage();
  
  if (imageUrl) {
    // Preload image
    const img = new Image();
    img.onload = () => {
      imageEl.src = imageUrl;
      loadingEl.style.display = 'none';
      imageEl.classList.add('visible');
    };
    img.onerror = () => {
      loadingEl.textContent = 'Failed to load image, trying again...';
      setTimeout(loadAndShowImage, 1000);
    };
    img.src = imageUrl;
  } else {
    loadingEl.textContent = 'Failed to fetch, trying again...';
    setTimeout(loadAndShowImage, 1000);
  }
  
  // Reset countdown
  countdownValue = 5;
  countdownEl.textContent = countdownValue;
}

function startCountdown() {
  countdownInterval = setInterval(() => {
    countdownValue--;
    countdownEl.textContent = countdownValue;
    
    if (countdownValue <= 0) {
      countdownValue = 5;
      loadAndShowImage();
    }
  }, 1000);
}

// Initial load
loadAndShowImage();

// Start the 5-second rotation
setTimeout(() => {
  startCountdown();
  setInterval(loadAndShowImage, 5000);
}, 5000);