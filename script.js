document.addEventListener('DOMContentLoaded', () => {
    // Event Data with Unique IDs
    const events = [
        {
            id: 1,
            title: "Tech Conference 2024",
            date: "2024-05-15",
            description: "A gathering of tech enthusiasts to explore the latest trends in AI, blockchain, and cloud computing. Join us for a day of insightful talks and networking.",
            category: "upcoming",
            image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQuy3QkuDZvjFmanqjGdcikRAizgE4Tm-0PchlhDoxImazW3J4FgK6a4e3_uCag"
        },
        {
            id: 2,
            title: "Art Workshop",
            date: "2024-05-20",
            description: "Learn painting from experts. This workshop covers watercolor, acrylics, and oil painting techniques suitable for beginners and intermediate artists.",
            category: "upcoming",
            image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTxTxLhYcD7CyKIaoeLiwhNnr_z8Gg-DVdHTaDV4jrJbip8tNspnH0V5bbJqhYq"
        },
        {
            id: 3,
            title: "Music Fest",
            date: "2024-06-01",
            description: "Live music all night long featuring top local bands and a surprise international guest performance. Food and drinks will be available.",
            category: "upcoming",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwOoyGo6OH60_qTf1rvGlW4IY0h2MrAqcF1el2wqq7_YsqcIEAkjER5tY1aFl1"
        },
        {
            id: 4,
            title: "Tech Innovation Summit",
            date: "2024-02-10",
            description: "Showcasing the latest in tech innovations from startups and established tech giants. Don't miss the keynote speech on the future of technology.",
            category: "ongoing",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYMmhRqDg5hDHUUZJfmX-YIMndn9pMHkytA6Ns83GPEe6GLmXQBsVOJorMRZKH"
        },
        {
            id: 5,
            title: "Campus Art Fair",
            date: "2024-02-12",
            description: "Student art exhibition displaying the finest works from the arts department. Paintings, sculptures, and digital art will be on display.",
            category: "ongoing",
            image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTxTxLhYcD7CyKIaoeLiwhNnr_z8Gg-DVdHTaDV4jrJbip8tNspnH0V5bbJqhYq"
        },
        {
            id: 6,
            title: "Alumni Meet 2023",
            date: "2023-11-15",
            description: "Reconnecting with old friends and professors. A nostalgic evening filled with memories, laughter, and networking opportunities.",
            category: "completed",
            image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQvuGzuufgjlnyq-L_OKndNjJUnjkaAIZCdrfiL4RzclIQwa0ynPgII6wthR-2S"
        },
        {
            id: 7,
            title: "Science Expo 2023",
            date: "2023-10-20",
            description: "Exploring scientific wonders through interactive exhibits and live demonstrations. Perfect for science enthusiasts of all ages.",
            category: "completed",
            image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT_ZU5PWvvR7HfIIG8uIzOldDtbP7t5NoKC-PBoi_cM8WBvdF5iHvcOXPv6Am21"
        },
        {
            id: 8,
            title: "AI Workshop",
            date: "2024-07-10",
            description: "Deep dive into machine learning and neural networks. Hands-on coding sessions included. Bring your laptops!",
            category: "upcoming",
            image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRVnOhRZNjNYIMk051BErbiKxFSCvH3djhXU_cv-EY25MxCiYOYS5z5uGoz7Cjt"
        },
        {
            id: 9,
            title: "Hackathon 2024",
            date: "2024-08-05",
            description: "Build efficient solutions to real-world problems in this 24-hour hackathon. Prizes worth $5000 up for grabs.",
            category: "upcoming",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXyLa8ktwQa7XP29C022sszfHg1VjlclsxS-MLly8GzqyRkaQPdgbtyRyfBemY"
        },
        {
            id: 10,
            title: "Summer Music Bash",
            date: "2024-06-25",
            description: "Beat the heat with cool tunes and refreshing drinks. An outdoor music event to kick off the summer vacation.",
            category: "upcoming",
            image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQecDBpty62Am-FDSFDC7OhoIPCFRtOpJ7Bs9W7TVvHsc9wW9c96m4Xjx5OxKsI"
        }
    ];

    // Check which page we are on
    const eventsGrid = document.querySelector('.events-grid');
    const eventDetailsContainer = document.getElementById('event-details-content');

    if (eventsGrid) {
        // We are on the main listing page
        initializeListingPage();
    } else if (eventDetailsContainer) {
        // We are on the details page
        initializeDetailsPage();
    }

    function initializeListingPage() {
        const filterButtons = document.querySelectorAll('.filter-btn');

        // Function to render events
        function renderEvents(filter = 'all') {
            eventsGrid.innerHTML = ''; // Clear current events

            // Filter events
            let filteredEvents = events;
            if (filter !== 'all') {
                filteredEvents = events.filter(event => event.category === filter);
            }

            // Sort events by date
            filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

            // Create HTML for each event
            filteredEvents.forEach(event => {
                const dateObj = new Date(event.date);
                const dateString = dateObj.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

                const eventCard = document.createElement('article');
                eventCard.className = 'event-card';
                // Make the card clickable and link to details page
                eventCard.onclick = () => window.location.href = `event-details.html?id=${event.id}`;
                eventCard.style.cursor = 'pointer';

                eventCard.innerHTML = `
                    <div class="card-image" style="background-image: url('${event.image}');"></div>
                    <div class="card-content">
                        <h3>${event.title}</h3>
                        <span class="date">${dateString}</span>
                        <p>${event.description.substring(0, 100)}...</p>
                    </div>
                `;
                eventsGrid.appendChild(eventCard);
            });
        }

        // Initial render
        renderEvents('all');

        // Filter Button Event Listeners
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                button.classList.add('active');

                const filterValue = button.getAttribute('data-filter');
                renderEvents(filterValue);
            });
        });

        // Search functionality
        const searchButton = document.querySelector('.search-bar button');
        const searchInput = document.querySelector('.search-bar input');

        if (searchButton && searchInput) {
            searchButton.addEventListener('click', () => {
                const query = searchInput.value.toLowerCase();
                if (query) {
                    const searchResults = events.filter(event =>
                        event.title.toLowerCase().includes(query) ||
                        event.description.toLowerCase().includes(query)
                    );

                    eventsGrid.innerHTML = '';
                    searchResults.forEach(event => {
                        const dateObj = new Date(event.date);
                        const dateString = dateObj.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
                        const eventCard = document.createElement('article');
                        eventCard.className = 'event-card';
                        eventCard.onclick = () => window.location.href = `event-details.html?id=${event.id}`;
                        eventCard.style.cursor = 'pointer';
                        eventCard.innerHTML = `
                            <div class="card-image" style="background-image: url('${event.image}');"></div>
                            <div class="card-content">
                                <h3>${event.title}</h3>
                                <span class="date">${dateString}</span>
                                <p>${event.description}</p>
                            </div>
                        `;
                        eventsGrid.appendChild(eventCard);
                    });
                }
            });
        }
    }

    function initializeDetailsPage() {
        const urlParams = new URLSearchParams(window.location.search);
        const eventId = parseInt(urlParams.get('id'));

        const event = events.find(e => e.id === eventId);

        if (event) {
            const dateObj = new Date(event.date);
            const dateString = dateObj.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', weekday: 'long' });

            eventDetailsContainer.innerHTML = `
                <div class="details-image" style="background-image: url('${event.image}');"></div>
                <div class="details-content">
                    <h1>${event.title}</h1>
                    <div class="meta-info">
                        <span class="date-badge">${dateString}</span>
                        <span class="category-badge">${event.category}</span>
                    </div>
                    <div class="description">
                        <h3>About this Event</h3>
                        <p>${event.description}</p>
                    </div>
                </div>
            `;
        } else {
            eventDetailsContainer.innerHTML = '<p>Event not found.</p>';
        }
    }

    // Get Notified Modal Logic
    const modal = document.getElementById("notify-modal");
    const btn = document.getElementById("get-notified-btn");
    const span = document.querySelector("#notify-modal .close-btn");
    const form = document.getElementById("notify-form");

    if (btn) {
        btn.onclick = function () {
            modal.style.display = "flex"; // Use flex to center
        }
    }

    if (span) {
        span.onclick = function () {
            modal.style.display = "none";
        }
    }

    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    if (form) {
        form.onsubmit = function (e) {
            e.preventDefault();
            const name = form.querySelector('input[type="text"]').value;
            alert(`Thanks ${name}! You have successfully subscribed to event notifications.`);
            modal.style.display = "none";
            form.reset();
        }
    }
});
