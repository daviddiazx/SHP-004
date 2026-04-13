function calculateShipping () {
    let Weight = parseFloat(document.getElementById("Weight").value);
    let isIntenational = document.getElementById("isInternational").value === "true";
    let isUrgent = document.getElementById("isUrgent").value === "true";

    let shippingType = "Standard";

        let extraCost = false;

    if (Weight > 10) {
        extraCost = true;
    }

    if (isIntenational) {
        shippingType = "International";
    }

    if (isUrgent) {
        shippingType = "Priority";        
    }

    document.getElementById("result").innerHTML = `Shipping Type: ${shippingType} <br> Extra Cost: ${extraCost}`;

}
