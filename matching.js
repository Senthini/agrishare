

document.getElementById("matchForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let market = document.getElementById("market").value.trim().toLowerCase();

    let result = document.getElementById("result");

    let farmers = JSON.parse(localStorage.getItem("farmers")) || [];

    let matches = farmers.filter(function(farmer) {
        return farmer.market.toLowerCase() === market;
    });

    if (matches.length > 0) {
        result.innerHTML = "<h3>Matching Farmers Found!</h3>";

        matches.forEach(function(farmer) {
            result.innerHTML += `
                <div class="farmer-card">
                    <h3>${farmer.name}</h3>
                    <p>Crop: ${farmer.crop}</p>
                    <p>Quantity: ${farmer.quantity} kg</p>
                    <p>Location: ${farmer.location}</p>
                    <p>Market: ${farmer.market}</p>
                </div>
            `;
        });
    } else {
        result.innerHTML = "<h3>No matching farmers found.</h3>";
    }
});
