// Zone Cards
let zonedata = [
    {
        id: 1,
        head: "East Zone",
        para: "Explore beautiful beaches in the East.",
        btn: "Explore Zone",
        link: "east.html" // East page ka link
    },
    {
        id: 2,
        head: "North Zone",
        para: "Discover amazing northern coastal areas.",
        btn: "Explore Zone",
        link: "north.html" // North page ka link
    },
    {
        id: 3,
        head: "West Zone",
        para: "Visit wonderful beaches in the West.",
        btn: "Explore Zone",
        link: "west.html" // West page ka link
    },
    {
        id: 4,
        head: "South Zone",
        para: "Find beautiful beaches in the South.",
        btn: "Explore Zone",
        link: "south.html" // South page ka link
    }
];

let zone = document.getElementById("zonecards");

zonedata.forEach(item => {
    zone.innerHTML += `
        <div class="col-lg-3 col-md-6 col-sm-6">
            <div class="zone-card h-100">
                <h3>${item.head}</h3>
                <p>${item.para}</p>
                
                <!-- Yahan item.link lagaya hai -->
                <a href="${item.link}"> 
                    <button class="btn btn-outline-light">
                        ${item.btn}
                    </button>
                </a>
            </div>
        </div>
    `;
});
