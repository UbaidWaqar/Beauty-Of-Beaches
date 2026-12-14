// Advertisiment Cards 


let data = [

    {   
        id : 1 ,
        offer : "25% OFF",
        img : "images/Visitor Ad 2.jpg" ,
        title : "🚌 Coastal Express Bus" ,
        txt : "Direct luxury AC coach service to top coastal & beach destinations every weekend." ,
        title_2 :  "Starting from $15 / seat" ,
        btn : "Book Bus Ticket" ,
       
    },    

    {   
        id : 2 ,
        offer : "HOT DEAL",
        img : "images/Visitor Ad 1.jpg" ,
        title : "✈️ SkyWave Airlines" ,
        txt : "Fly non-stop to world-famous tropical beaches across North, South, East & West zones." ,
        title_2 :  "Round-Trip from $199" ,
        btn : "Search & Book Flights"
    }    

]   




let card = document.getElementById("busCard")

data.forEach(item => {

card.innerHTML += `    

  <div class="col-md-6 col-lg-5 col-sm-12">
                        <div class="card ad-card h-100 border-2 shadow-sm position-relative">
                            <span class="badge bg-danger position-absolute top-0 end-0 m-3 fs-6 offer-badge">${item.offer}</span>
                            <img src="${item.img}" class="card-img-top" alt="Luxury Beach Bus">
                            <div class="card-body text-center d-flex flex-column">
                                <h4 class="card-title fw-bold text-white">${item.title}</h4>
                                <p class="card-text text-white">${item.txt}</p>
                                <div class="mt-auto">
                                    <p class="fw-bold text-white fs-5 mb-3">${item.title_2}</p>
                                    <a href="contact.html" class="btn my-btn w-50 fw-bold">${item.btn}</a>
                                </div>    
                            </div>    
                        </div>    
                    </div>    


`                    
    
});

