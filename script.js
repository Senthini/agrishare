

document.getElementById("farmerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let farmer = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        location: document.getElementById("location").value,
        crop: document.getElementById("crop").value,
        quantity: document.getElementById("quantity").value,
        market: document.getElementById("market").value.trim()
    };

    let farmers = JSON.parse(localStorage.getItem("farmers")) || [];

    farmers.push(farmer);

    localStorage.setItem("farmers", JSON.stringify(farmers));

    alert("Farmer Registered Successfully!");

    this.reset();

});
