
document.addEventListener("DOMContentLoaded", function () {

    // HTML CONTENT
    document.getElementById("bbInfoTicker").innerHTML = `
        <div class="bb-info-ticker">
            <div class="ticker-track">
                <div class="ticker-content">

                    <span id="bbDateTime"></span>

                    <span> | </span>

                    <span id="bbLocation">
                        Location: Not shared
                    </span>

                    <button id="bbLocationButton">
                        Share Location
                    </button>

                </div>
            </div>
        </div>
    `;

    // DATE AND TIME
    function showTime() {
        let now = new Date();

        document.getElementById("bbDateTime").innerHTML =
            "Date: " + now.toLocaleDateString() +
            " | Time: " + now.toLocaleTimeString();
    }

    showTime();
    setInterval(showTime, 1000);

    // SHARE LOCATION
    document.getElementById("bbLocationButton").onclick = function () {

        if (navigator.geolocation) {

            navigator.geolocation.getCurrentPosition(function (position) {

                document.getElementById("bbLocation").innerHTML =
                    "Location: " +
                    position.coords.latitude + ", " +
                    position.coords.longitude;

            });

        } else {
            alert("Location not supported");
        }
    };

});




document.addEventListener("DOMContentLoaded", function () {

    // VISITOR COUNTER

    let count = localStorage.getItem("visitorCount");

    if (count === null) {
        count = 0;
    }

    count++;

    localStorage.setItem("visitorCount", count);

    document.getElementById("visitorCount").innerText = count;

});
