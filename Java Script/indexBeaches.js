
let card_data = [
    {
        id: 1,
        img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600",
        head: "Maldives Beach",
        para: "Enjoy crystal clear  beautiful white sandy beaches.",
        btn: "Explore More"
    },
    {
        id: 2,
        img: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=600",
        head: "Beautiful Island",
        para: "Discover amazing islands and peaceful ocean views.",
        btn: "Explore More"
    },
    {
        id: 3,
        img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600",
        head: "Tropical Paradise",
        para: "Experience a relaxing holiday in tropical surroundings.",
        btn: "Explore More"
    },
    {
        id: 4,
        img: "images/toropical.jpg",
        head: "Amazing Beach",
        para: "Enjoy beautiful scenery and crystal clear water.",
        btn: "Explore More"
    }
];

card_data.forEach(item => {

    let beach = document.getElementById("my_beaches");

    beach.innerHTML += `
      <div class="col-lg-3 col-md-6" >
        <div class="card beach-card shadow-sm">

            <img src="${item.img}" class="card-img-top" alt="${item.head}">

            <div class="card-body">
                <h5 class="card-title">${item.head}</h5>

                <p class="card-text text-secondary">
                    ${item.para}
                </p>

                <a href="gallery.html" class="btn custom-btn">
                    ${item.btn}
                </a>
            </div>

        </div>
         </div>

    `;
});
