
// Store travel recommendation data
let travelData = null;

// Fetch recommendation data from the JSON file
fetch('./travel_recommendation_api.json')
    .then(response => {
        if (!response.ok) {
            throw new Error('Unable to load travel data');
        }

        return response.json();
    })
    .then(data => {
        travelData = data;
        console.log('Travel data loaded successfully:', travelData);
    })
    .catch(error => {
        console.error('Error loading travel data:', error);
    });


// Task 7 and 8: Search recommendations
function searchRecommendations() {

    const input = document.getElementById('searchInput')
        .value.trim().toLowerCase();

    const results = document.getElementById('results');

    results.innerHTML = '';

    if (!input) {
        results.textContent = 'Please enter a keyword.';
        return;
    }

    // Check whether JSON data has loaded
    if (!travelData) {
        results.textContent =
            'Travel data is still loading. Please try again.';
        return;
    }

    let recommendations = [];

    // Beach keyword variations
    if (['beach', 'beaches'].includes(input)) {
        recommendations = travelData.beaches || [];
    }

    // Temple keyword variations
    else if (['temple', 'temples'].includes(input)) {
        recommendations = travelData.temples || [];
    }

    // Country keyword variations
    else if (['country', 'countries'].includes(input)) {
        recommendations = (travelData.countries || []).map(country => ({
            name: country.name,
            imageUrl: country.cities?.[0]?.imageUrl,
            description: `Explore ${country.name}. ${country.cities?.[0]?.description || ''}`
        }));
    }

    // Handle invalid keywords
    else {
        results.textContent =
            'No recommendations found. Try beach, beaches, temple, temples, country or countries.';
        return;
    }

    // Check if recommendations exist
    if (recommendations.length === 0) {
        results.textContent = 'No recommendations available.';
        return;
    }

    // Display recommendation cards
    recommendations.forEach(place => {

        const card = document.createElement('div');
        card.className = 'result-card';

        const image = document.createElement('img');
        image.src = place.imageUrl;
        image.alt = place.name || 'Travel destination';

        image.onerror = function () {
            this.style.display = 'none';
        };

        const title = document.createElement('h3');
        title.textContent = place.name;

        const description = document.createElement('p');
        description.textContent = place.description;

        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(description);

        results.appendChild(card);
    });
}


// Task 9: Reset search
function resetSearch() {

    document.getElementById('searchInput').value = '';

    document.getElementById('results').innerHTML = '';
}


// Task 10: Optional country time function
function getCountryTime(timeZone) {

    const options = {
        timeZone: timeZone,
        hour12: true,
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric'
    };

    return new Date().toLocaleTimeString('en-US', options);
}


// Display current time in New York
console.log(
    'Current time in New York:',
    getCountryTime('America/New_York')
);
