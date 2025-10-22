document.addEventListener("DOMContentLoaded", function() {
    var cart = {};
    var cartItems = document.getElementById("cart-items");
    var cartTotal = document.getElementById("cart-total");
	var buyButton = document.getElementById("buy-button");

    function updateCartDisplay() {
        cartItems.innerHTML = "";
		buyButton.innerHTML = "";
        var total = 0;

        for (var name in cart) {
            if (cart.hasOwnProperty(name)) {
                var item = cart[name];
                var price = item.price;
                var quantity = item.quantity;

                var li = document.createElement("li");
                li.innerHTML = name + " - " + quantity + " x $" + price + 
                    ' <button class="remove-item" data-name="' + name + '">Supprimer</button>';
                cartItems.appendChild(li);
                total += price * quantity;
            }
        }

        cartTotal.textContent = "Total: $" + total.toFixed(2);
		
		if(Object.keys(cart).length > 0) {
			buyButton.innerHTML = "<div class='bouttonvert'>Acheter</div>"
		}
    }

    var buttons = document.querySelectorAll(".bouttonvert2");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener("click", function() {
            var name = this.getAttribute("data-name");
            var price = parseFloat(this.getAttribute("data-price"));
            var quantityInput = this.previousElementSibling;
            var quantity = parseInt(quantityInput.value, 10) || 1;

            if (cart[name]) {
                cart[name].quantity += quantity;
            } else {
                cart[name] = { price: price, quantity: quantity };
            }

            updateCartDisplay();
        });
    }

    cartItems.addEventListener("click", function(event) {
        var target = event.target;
        if (target.classList && target.classList.contains("remove-item")) {
            var name = target.getAttribute("data-name");
            delete cart[name];
            updateCartDisplay();
        }
    });
});