const destinations = [
    {
        id: "manali",
        name: "Manali",
        image: "https://i.postimg.cc/90bmKCT0/manali.png",
        bestTime: "October to June",
        idealFor: "Romantic, Adventurous",
        moods: ["romantic", "adventurous"],
        thingsToDo: ["Solang Valley Paragliding", "Rohtang Pass Snow Fun", "Old Manali Café Hopping", "Hadimba Temple Visit", "Beas River Rafting"],
        cafes: ["Johnson's Café", "Café 1947", "Lazy Dog"],
        shopping: ["Mall Road", "Old Manali Market"],
    },
    {
        id: "shimla",
        name: "Shimla",
        image: "https://i.postimg.cc/bY9wsHMf/shimla.png",
        bestTime: "March to June, November to February",
        idealFor: "Budget Friendly",
        moods: ["budget"],
        thingsToDo: ["The Ridge Stroll", "Jakhoo Temple Trek", "Toy Train Ride", "Mall Road Shopping", "Christ Church Visit"],
        cafes: ["Wake & Bake", "Café Sol"],
        shopping: ["Lakkar Bazaar", "Lower Bazaar"],
    },
    {
        id: "mussoorie",
        name: "Mussoorie",
        image: "https://i.postimg.cc/mkjLJBMZ/mussorie.png",
        bestTime: "April to June, September to November",
        idealFor: "Café Vibes, Budget Friendly",
        moods: ["cafe-vibes", "budget"],
        thingsToDo: ["Kempty Falls", "Gun Hill Ropeway", "Lal Tibba Viewpoint", "Camel's Back Road Walk", "Company Garden"],
        cafes: ["Landour Bakehouse", "Little Llama Café"],
        shopping: ["Mall Road", "Tibetan Market"],
    },
    {
        id: "nainital",
        name: "Nainital",
        image: "https://i.postimg.cc/ZnHb2435/nainital.png",
        bestTime: "March to June, October to February",
        idealFor: "Peaceful",
        moods: ["peaceful"],
        thingsToDo: ["Boating in Naini Lake", "Eco Cave Gardens", "Snow View Point", "Naina Devi Temple", "Mall Road Walk"],
        cafes: ["Café Chica", "Simz Café"],
        shopping: ["Tibetan Market", "Bara Bazar"],
    },
    {
        id: "darjeeling",
        name: "Darjeeling",
        image: "https://i.postimg.cc/L438nB7H/darjeeling.png",
        bestTime: "April to June, October to December",
        idealFor: "Peaceful, Café Vibes",
        moods: ["peaceful", "cafe-vibes"],
        thingsToDo: ["Tiger Hill Sunrise", "Batasia Loop", "Toy Train Journey", "Tea Garden Tour", "Ghoom Monastery"],
        cafes: ["Glenary's", "Keventers"],
        shopping: ["Mall Road", "Chowk Bazaar"],
    },
    {
        id: "munnar",
        name: "Munnar",
        image: "https://i.postimg.cc/NFDsSBT0/munnar.png",
        bestTime: "September to March",
        idealFor: "Romantic",
        moods: ["romantic"],
        thingsToDo: ["Tea Museum Visit", "Eravikulam National Park", "Mattupetty Dam", "Echo Point", "Anamudi Peak"],
        cafes: ["Rapsy Restaurant", "Munnar Tea Bar"],
        shopping: ["Munnar Market", "Spices Shops"],
    },
    {
        id: "coorg",
        name: "Coorg",
        image: "https://i.postimg.cc/NFDsSBTr/coorg.png",
        bestTime: "October to March",
        idealFor: "Adventurous",
        moods: ["adventurous"],
        thingsToDo: ["Abbey Falls", "Raja's Seat", "Dubare Elephant Camp", "Coffee Plantation Tour", "Mandalpatti Jeep Safari"],
        cafes: ["Big Cup Café", "Ainmane Coffee"],
        shopping: ["Kushalnagar Market", "Coorg Jewelers"],
    },
    {
        id: "ooty",
        name: "Ooty",
        image: "https://i.postimg.cc/zv7z68WT/ooty.png",
        bestTime: "April to June, September to November",
        idealFor: "Romantic, Café Vibes",
        moods: ["romantic", "cafe-vibes"],
        thingsToDo: ["Ooty Lake Boating", "Botanical Gardens", "Doddabetta Peak", "Nilgiri Mountain Railway", "Rose Garden"],
        cafes: ["Willy's Coffee Pub", "Earl's Secret"],
        shopping: ["Commercial Road", "Tibetan Market"],
    },
    {
        id: "mount-abu",
        name: "Mount Abu",
        image: "https://i.postimg.cc/RhdSy4fd/mount-abu.png",
        bestTime: "November to June",
        idealFor: "Peaceful, Budget Friendly",
        moods: ["peaceful", "budget"],
        thingsToDo: ["Dilwara Temples", "Nakki Lake Boating", "Sunset Point", "Guru Shikhar Trek", "Peace Park"],
        cafes: ["Café Shikibo", "Mulberry Tree"],
        shopping: ["Nakki Lake Market", "Rajasthali Market"],
    },
    {
        id: "auli",
        name: "Auli",
        image: "https://i.postimg.cc/fyDW8JV6/auli.png",
        bestTime: "December to March (Skiing), May to November",
        idealFor: "Adventurous",
        moods: ["adventurous"],
        thingsToDo: ["Skiing on Slopes", "Cable Car Ride", "Auli Lake Visit", "Trek to Kwani Bugyal", "Joshimath Monastery"],
        cafes: ["Clifftop Club Restaurant", "Auli Café"],
        shopping: ["Joshimath Market"],
    },
];

document.addEventListener('DOMContentLoaded', () => {
    const scrollContainer = document.querySelector('.landscape-scroll');
    const moodBtns = document.querySelectorAll('.mood-btn');
    const dice = document.getElementById('dice');
    const togetherToggle = document.getElementById('togetherToggle');
    const togetherBanner = document.getElementById('togetherBanner');
    const modal = document.getElementById('destinationModal');
    const modalClose = document.querySelector('.modal-close');

    // Render cards
    function renderCards() {
        if (!scrollContainer) return;
        scrollContainer.innerHTML = '';
        destinations.forEach(dest => {
            const card = document.createElement('div');
            card.className = 'destination-card';
            card.id = `card-${dest.id}`;
            card.innerHTML = `
                <img src="${dest.image}" alt="${dest.name}">
                <div class="card-overlay">
                    <span class="card-tag">${dest.idealFor}</span>
                    <h3 style="margin-top: 15px;">${dest.name}</h3>
                </div>
            `;
            card.onclick = () => openModal(dest);
            scrollContainer.appendChild(card);
        });
    }

    renderCards();

    // Dice Roll Logic
    if (dice) {
        dice.onclick = () => {
            dice.classList.add('rolling');
            setTimeout(() => {
                dice.classList.remove('rolling');
                const randomDest = destinations[Math.floor(Math.random() * destinations.length)];
                const diceFace = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'][Math.floor(Math.random() * 6)];
                dice.innerText = diceFace;

                const targetCard = document.getElementById(`card-${randomDest.id}`);
                if (targetCard) {
                    targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                    document.querySelectorAll('.destination-card').forEach(c => c.classList.remove('highlight'));
                    targetCard.classList.add('highlight');
                }

                setTimeout(() => openModal(randomDest), 800);
            }, 1000);
        };
    }

    // Style Header on Scroll
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (header) {
            if (window.scrollY > 50) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        }
    });

    // Mood Filtering
    moodBtns.forEach(btn => {
        btn.onclick = () => {
            moodBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const mood = btn.dataset.mood;

            document.querySelectorAll('.destination-card').forEach(card => {
                const destId = card.id.replace('card-', '');
                const dest = destinations.find(d => d.id === destId);
                if (dest.moods.includes(mood)) {
                    card.style.opacity = '1';
                    card.style.filter = 'grayscale(0%)';
                } else {
                    card.style.opacity = '0.3';
                    card.style.filter = 'grayscale(100%)';
                }
            });
        };
    });

    // Explore Together
    if (togetherToggle) {
        togetherToggle.onchange = (e) => {
            if (e.target.checked) {
                togetherBanner.classList.add('show');
                document.body.classList.add('together-mode');
            } else {
                togetherBanner.classList.remove('show');
                document.body.classList.remove('together-mode');
            }
        };
    }

    // Modal Handling
    function openModal(dest) {
        const content = document.getElementById('modalContent');
        if (!content) return;
        content.innerHTML = `
            <div class="modal-hero">
                <img src="${dest.image}" alt="${dest.name}">
                <div class="card-overlay">
                    <h1>${dest.name}</h1>
                </div>
            </div>
            <div class="modal-body">
                <div class="modal-grid">
                    <div class="modal-left">
                        <div class="info-item">
                            <span class="info-label">Best Time To Visit</span>
                            <p>${dest.bestTime}</p>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Ideally Suited For</span>
                            <p>${dest.idealFor}</p>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Things to do together</span>
                            <ul>
                                ${dest.thingsToDo.map(item => `<li>${item}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                    <div class="modal-right">
                        <div class="info-item">
                            <span class="info-label">Popular Cafés</span>
                            <p>${dest.cafes.join(', ')}</p>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Local Shopping</span>
                            <p>${dest.shopping.join(', ')}</p>
                        </div>
                        <button class="btn btn-primary" style="width: 100%; margin-top:20px;" onclick="window.open('https://www.airbnb.co.in/s/${dest.name}/homes', '_blank')">Explore Stays</button>
                    </div>
                </div>
            </div>
        `;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    if (modalClose) {
        modalClose.onclick = () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        };
    }

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };
});

function invitePartner() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        alert("Link copied to clipboard! Share it with your partner.");
    });
}

function shareWhatsApp() {
    const url = window.location.href;
    window.open(`https://wa.me/?text=${encodeURIComponent("Check out Mist & Muse: " + url)}`, '_blank');
}
