const restaurant = {
  name: "Foodie Palace",
  menu: ["Pizza", "Burger", "Pasta", "Sandwich"],
  prices: {
    Pizza: 200,
    Burger: 150,
    Pasta: 180,
    Sandwich: 120,
  },
  placeOrder: function (customer, ...items) {
    let resultBox = document.getElementById("result");
    resultBox.innerHTML = `<p>Hello <b>${customer}</b>, welcome to ${this.name}!</p>`;

    let total = 0;
    items.forEach((item) => {
      if (this.menu.includes(item)) {
        resultBox.innerHTML += `✔️ ${item} - ₹${this.prices[item]}<br>`;
        total += this.prices[item];
      } else {
        resultBox.innerHTML += `❌ ${item} is not available.<br>`;
      }
    });

    resultBox.innerHTML += `<p class="bill">💰 Total Bill: ₹${total}</p>`;
  },
};

const orderAtFoodiePalace = restaurant.placeOrder.bind(restaurant);

document.getElementById("placeOrderBtn").addEventListener("click", () => {
  const name = document.getElementById("customerName").value;
  const selectedItems = [
    ...document.querySelectorAll("input[type='checkbox']:checked"),
  ].map((cb) => cb.value);

  if (!name) {
    alert("Please enter your name!");
    return;
  }
  if (selectedItems.length === 0) {
    alert("Please select at least one item!");
    return;
  }

  orderAtFoodiePalace(name, ...selectedItems);
});
