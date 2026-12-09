// Data
const stores = [
    { name: "Sta. Rosa Branch", address: "SM City Sta. Rosa, Laguna", hours: "10:00 AM – 9:00 PM", phone: "(049) 555-0101" },
    { name: "Calamba Branch", address: "SM City Calamba, Laguna", hours: "10:00 AM – 9:00 PM", phone: "(049) 555-0102" },
    { name: "San Pablo Branch", address: "SM City San Pablo, Laguna", hours: "10:00 AM – 8:00 PM", phone: "(049) 555-0103" },
    { name: "Lucena Branch", address: "Robinsons Place Lucena, Quezon", hours: "10:00 AM – 8:00 PM", phone: "(042) 555-0104" },
    { name: "Batangas Branch", address: "SM City Batangas, Batangas City", hours: "10:00 AM – 9:00 PM", phone: "(043) 555-0105" },
    { name: "Manila Branch", address: "SM City Manila, Ermita, Manila", hours: "10:00 AM – 9:00 PM", phone: "(02) 555-0106" }
];

// Variables
const container = document.getElementById("storeList");

// Display
container.innerHTML = stores.map(store => `
    <div class="col-12 col-md-6 col-lg-4">
        <article class="store-card">
            <h3>${store.name}</h3>
            <dl class="store-list">
                <div class="store-row"><dt>Address</dt><dd>${store.address}</dd></div>
                <div class="store-row"><dt>Open daily</dt><dd>${store.hours}</dd></div>
                <div class="store-row"><dt>Phone</dt><dd>${store.phone}</dd></div>
            </dl>
            <div class="store-links">
                <a class="btn-site btn-ink" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.address)}" target="_blank" rel="noopener">
                    <i class="bi bi-geo-alt" aria-hidden="true"></i> Directions
                </a>
                <a class="btn-site btn-line" href="tel:${store.phone.replace(/[^\d]/g, "")}">
                    <i class="bi bi-telephone" aria-hidden="true"></i> Call
                </a>
            </div>
        </article>
    </div>
`).join("");