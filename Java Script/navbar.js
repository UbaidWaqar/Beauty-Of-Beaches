
// All Pages Nav Bar 

let nav = document.getElementById("my-navbar")

nav.innerHTML += `

            <div class="container-fluid ">

                 <h3 class="navbar-brand logo fs-3 text-white">
                     Beauty Of <span>Beaches</span>
                 </h3>

                <button class="navbar-toggler" type="button"

                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation">

                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse" id="navbarSupportedContent">

                    <ul class="navbar-nav ms-auto mb-2 mb-lg-0">

                        <li class="nav-item">
                            <a class="nav-link" href="index.html">Home</a>
                        </li>

                        <li class="nav-item dropdown">

                            <a class="nav-link ddtxt  dropdown-toggle" href="#"
                                role="button" data-bs-toggle="dropdown"
                                aria-expanded="false">
                                Zones
                            </a>

                            <ul class="dropdown-menu">
                                <li><a class="dropdown-item" href="east.html">East Zone</a></li>
                                <li><a class="dropdown-item" href="west.html">West Zone</a></li>
                                <li><a class="dropdown-item" href="north.html">North Zone</a></li>
                                <li><a class="dropdown-item" href="south.html">South Zone</a></li>
                            </ul>
                        </li>

                        <li class="nav-item">
                            <a class="nav-link" href="gallery.html">Gallery</a>
                        </li>

                     
                         <li class="nav-item">
                            <a class="nav-link" href="about.html">About</a>
                        </li>

                        <li class="nav-item">
                            <a class="nav-link" href="sitemap.html">Site Map</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="feedback.html">FeedBack</a>
                        </li>
                         <li class="nav-item">
                            <a class="nav-link" href="contact.html">Contact</a>
                        </li>

                        <div class="visitor-counter">
    <span>Visitors:</span>
    <span id="visitorCount">0</span>
</div>

                    </ul>
                </div>
            </div>


                
`




