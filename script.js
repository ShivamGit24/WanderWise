document.addEventListener('DOMContentLoaded', () => {
    
    const navButtons = document.querySelectorAll('.nav-btn');
    const pages = document.querySelectorAll('.page-section');

    navButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            navButtons.forEach(btn => btn.classList.remove('active'));
            pages.forEach(page => page.classList.remove('active'));

            button.classList.add('active');
            const targetPageId = button.getAttribute('data-target');
            document.getElementById(targetPageId).classList.add('active');
        });
    });

    const searchInput = document.querySelector('.search-box input');
    const searchButton = document.querySelector('.search-box button');
    const galleryTitle = document.getElementById('gallery-title');
    const defaultGrid = document.getElementById('destinations-grid');
    const searchGrid = document.getElementById('search-gallery-grid');

    searchButton.addEventListener('click', () => {
        const userInput = searchInput.value.trim().toLowerCase();

        if (userInput === '') {
            galleryTitle.innerText = "Popular Destinations";
            defaultGrid.style.display = "grid";
            searchGrid.style.display = "none";
            return;
        }

        defaultGrid.style.display = "none";
        searchGrid.style.display = "grid";

        if (userInput === 'darjeeling') {
            galleryTitle.innerText = "Exploring Darjeeling...";
            searchGrid.innerHTML = `
                <div class="card">
                    <div class="card-img" style="background: url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=500') center/cover;"></div>
                    <h3>Tiger Hill</h3>
                    <p>Beautiful sunrise views over Mount Kanchenjunga.</p>
                </div>
                <div class="card">
                    <div class="card-img" style="background: url('https://images.unsplash.com/photo-1626082896492-766af4eb6501?w=500') center/cover;"></div>
                    <h3>Rock Garden</h3>
                    <p>A beautiful terraced picnic garden with natural waterfalls.</p>
                </div>
            `;
        } 
        else if (userInput === 'manali') {
            galleryTitle.innerText = "Exploring Manali...";
            searchGrid.innerHTML = `
                <div class="card">
                    <div class="card-img" style="background: url('https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=500') center/cover;"></div>
                    <h3>Solang Valley</h3>
                    <p>Famous for adventure sports, skiing, and snow fields.</p>
                </div>
                <div class="card">
                    <div class="card-img" style="background: url('https://images.unsplash.com/photo-1597074866923-dc0589150358?w=500') center/cover;"></div>
                    <h3>Old Manali</h3>
                    <p>Charming trails, old orchards, and a peaceful atmosphere.</p>
                </div>
            `;
        } 
        else {
            galleryTitle.innerText = `Result for "${searchInput.value}"`;
            searchGrid.innerHTML = `
                <div class="card" style="grid-column: 1 / -1; text-align: center; padding: 2.5rem;">
                    <h3>📍 Ready to visit ${searchInput.value}!</h3>
                    <p style="margin-top: 0.5rem; color: var(--text-muted);">We don't have photo gallery mockups for this specific spot, but you can jump straight to the Budget or Itinerary tabs to plan your route!</p>
                </div>
            `;
        }
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchButton.click();
        }
    });

    const calcBtn = document.getElementById('calc-btn');

    calcBtn.addEventListener('click', () => {
        const distance = parseFloat(document.getElementById('distance').value) || 0;
        const mileage = parseFloat(document.getElementById('mileage').value) || 0;
        const fuelPrice = parseFloat(document.getElementById('fuel-price').value) || 0;
        const hotelCostPerNight = parseFloat(document.getElementById('hotel-cost').value) || 0;
        const totalDays = parseInt(document.getElementById('trip-days').value) || 0;
        const foodCostPerDay = parseFloat(document.getElementById('food-cost').value) || 0;

        let fuelCost = 0;
        if (mileage > 0) {
            fuelCost = (distance / mileage) * fuelPrice;
        }
        
        const totalHotelCost = hotelCostPerNight * totalDays;
        const totalFoodCost = foodCostPerDay * totalDays;
        const grandTotal = fuelCost + totalHotelCost + totalFoodCost;

        document.getElementById('out-fuel').innerText = '₹' + Math.round(fuelCost);
        document.getElementById('out-hotel').innerText = '₹' + Math.round(totalHotelCost);
        document.getElementById('out-food').innerText = '₹' + Math.round(totalFoodCost);
        document.getElementById('out-total').innerText = '₹' + Math.round(grandTotal);
    });

    const addItineraryBtn = document.getElementById('add-itinerary-btn');
    const itineraryList = document.getElementById('itinerary-list');

    let itineraryData = JSON.parse(localStorage.getItem('tripwise_itinerary')) || [];

    function displayItinerary() {
        itineraryList.innerHTML = ''; 
        
        itineraryData.forEach(item => {
            const dayBlock = document.createElement('div');
            dayBlock.className = 'day-block';
            
            const formattedText = item.text.replace(/\n/g, '<br>').replace(/,/g, '<br>');

            dayBlock.innerHTML = `
                <h4>${item.day}</h4>
                <p>${formattedText}</p>
            `;
            itineraryList.appendChild(dayBlock);
        });
    }

    addItineraryBtn.addEventListener('click', () => {
        const dayInput = document.getElementById('itinerary-day').value.trim();
        const activitiesInput = document.getElementById('itinerary-activities').value.trim();

        if (dayInput === '' || activitiesInput === '') {
            alert('Please fill out both fields.');
            return;
        }

        itineraryData.push({ day: dayInput, text: activitiesInput });
        localStorage.setItem('tripwise_itinerary', JSON.stringify(itineraryData));
        displayItinerary();

        document.getElementById('itinerary-day').value = '';
        document.getElementById('itinerary-activities').value = '';
    });

    const addPackingBtn = document.getElementById('add-packing-btn');
    const packingListElement = document.getElementById('packing-list');

    let packingData = JSON.parse(localStorage.getItem('tripwise_checklist')) || [];

    if (packingData.length === 0 && !localStorage.getItem('tripwise_visited')) {
        packingData = [
            { name: 'Jacket', checked: false },
            { name: 'Charger', checked: false },
            { name: 'Medicine', checked: false }
        ];
        localStorage.setItem('tripwise_checklist', JSON.stringify(packingData));
        localStorage.setItem('tripwise_visited', 'true');
    }

    function displayChecklist() {
        packingListElement.innerHTML = '';

        packingData.forEach((item, index) => {
            const li = document.createElement('li');
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = item.checked;
            
            checkbox.addEventListener('change', () => {
                packingData[index].checked = checkbox.checked;
                localStorage.setItem('tripwise_checklist', JSON.stringify(packingData));
            });

            const textLabel = document.createElement('span');
            textLabel.innerText = item.name;

            li.appendChild(checkbox);
            li.appendChild(textLabel);
            packingListElement.appendChild(li);
        });
    }

    addPackingBtn.addEventListener('click', () => {
        const itemInput = document.getElementById('packing-item').value.trim();

        if (itemInput === '') {
            alert('Please enter an item.');
            return;
        }

        packingData.push({ name: itemInput, checked: false });
        localStorage.setItem('tripwise_checklist', JSON.stringify(packingData));
        displayChecklist();

        document.getElementById('packing-item').value = '';
    });

    displayItinerary();
    displayChecklist();
});