// ✅ Generate 50 products with images
const products = [
  // Fruits
  { id: 1,name: "Apple", price: 120, img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=400&q=80"},
  { id: 2,name: "Banana", price: 40, img: "https://plus.unsplash.com/premium_photo-1664527307725-362b589c406d?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmFuYW5hc3xlbnwwfHwwfHx8MA%3D%3D"},
  { id: 3,name: "Orange", price: 90, img: "https://plus.unsplash.com/premium_photo-1669631944923-75bbc991f223?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8b3Jhbmdlc3xlbnwwfHwwfHx8MA%3D%3D"},
  { id: 4,name: "Mango", price: 150, img: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFuZ298ZW58MHx8MHx8fDA%3D"},
  { id: 5,name: "Strawberry", price: 200, img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=400&q=80"},
  { id: 6,name: "Pineapple", price: 180, img: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=400&q=80"},
  { id: 7,name: "Grapes", price: 140, img: "https://images.unsplash.com/photo-1515778767554-42d4b373f2b3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3JhcGVzfGVufDB8fDB8fHww"},
  { id: 8,name: "Watermelon", price: 90, img: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=400&q=80"},
  { id: 9,name: "Papaya", price: 70, img: "https://plus.unsplash.com/premium_photo-1722938907181-08d806f7b9a6?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGFwYXlhfGVufDB8fDB8fHww"},
  { id: 10,name: "Kiwi", price: 220, img: "https://plus.unsplash.com/premium_photo-1674382739482-5d36b98d653a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8a2l3aXxlbnwwfHwwfHx8MA%3D%3D"},

  // Vegetables
  { id: 11,name: "Tomato", price: 40, img: "https://plus.unsplash.com/premium_photo-1661811820259-2575b82101bf?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dG9tYXRvfGVufDB8fDB8fHww"},
  { id: 12,name: "Potato", price: 30, img: "https://media.istockphoto.com/id/692951090/photo/organic-potatoes-on-rustic-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=5wy5PVTtYCu0gtTOIM28NVlG27NeT-A0d09FXamzlWs="},
  { id: 13,name: "Onion", price: 35, img: "https://plus.unsplash.com/premium_photo-1668076517573-fa01307d87ad?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8b25pb258ZW58MHx8MHx8fDA%3D"},
  { id: 14,name: "Carrot", price: 50, img: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2Fycm90fGVufDB8fDB8fHww"},
  { id: 15,name: "Cabbage", price: 40, img: "https://media.istockphoto.com/id/175245000/photo/brussels-sprouts-and-cabbages.webp?a=1&b=1&s=612x612&w=0&k=20&c=oPP0ier3yJ2L9ET1VfO2I5VrVruELDqBOdr6pe23BFg="},
  { id: 16,name: "Cauliflower", price: 60, img: "https://media.istockphoto.com/id/524005764/photo/cauliflower.webp?a=1&b=1&s=612x612&w=0&k=20&c=nDj9s6ssoaNJFpF4y6GFUY2afL4ZyaMID2gfxyNCepw="},
  { id: 17,name: "Spinach", price: 35, img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=400&q=80"},
  { id: 18,name: "Broccoli", price: 80, img: "https://media.istockphoto.com/id/1360836158/photo/broccoli.webp?a=1&b=1&s=612x612&w=0&k=20&c=Kd6eDGRF8d_lgv3SMf-7OYxcaG1nCmGOj3cIAwI0_HY="},
  { id: 19,name: "Capsicum", price: 90, img: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=400&q=80"},
  { id: 20,name: "Cucumber", price: 45, img: "https://media.istockphoto.com/id/895071966/photo/raw-green-cucumbers.webp?a=1&b=1&s=612x612&w=0&k=20&c=TK4zD8b8q3a36PsWyyHTdV6yns8ICFFFkXbHHJkmB5E="},

  // Snacks
  { id: 21,name: "Chips", price: 30, img: "https://media.istockphoto.com/id/1426270938/photo/potato-wafer-aloo-chips.webp?a=1&b=1&s=612x612&w=0&k=20&c=AqOgnWxRFXpF8QEGJEJ140dfomz3vwSwm8Sz4mdbhrE="},
  { id: 22,name: "Biscuits", price: 25, img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmlzY3VpdHN8ZW58MHx8MHx8fDA%3D"},
  { id: 23,name: "Chocolate", price: 80, img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=80"},
  { id: 24,name: "Cookies", price: 50, img: "https://plus.unsplash.com/premium_photo-1670895802275-ed748ced4309?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29va2llc3xlbnwwfHwwfHx8MA%3D%3D"},
  { id: 25,name: "Popcorn", price: 60, img: "https://media.istockphoto.com/id/1221525495/photo/high-angle-view-of-popcorn-in-a-bowl-on-color-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=S5C8ISHd7geOCeHYv0PA6-zyhCUVk7VOCy9ThnYNIjQ="},
  { id: 26,name: "Donuts", price: 90, img: "https://media.istockphoto.com/id/465529983/photo/field-of-different-types-of-donuts.webp?a=1&b=1&s=612x612&w=0&k=20&c=uSJi2YzX0ioiD2s50dyBxnhV1UJqN6oeAuwGT5ZuQ9Y="},
  { id: 27,name: "Muffins", price: 70, img: "https://images.unsplash.com/photo-1593199970393-10f0f82e2e47?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bXVmZmluc3xlbnwwfHwwfHx8MA%3D%3D"},
  { id: 28,name: "Candy", price: 20, img: "https://images.unsplash.com/photo-1575224300306-1b8da36134ec?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FuZHl8ZW58MHx8MHx8fDA%3D"},
  { id: 29,name: "Ice Cream", price: 100, img: "https://media.istockphoto.com/id/157472912/photo/ice-cream-composition-on-a-bowl.webp?a=1&b=1&s=612x612&w=0&k=20&c=e1yPCusQJl2scx955yuv9LUcbx5e7OcARC_VgEDdz5Y="},
  { id: 30,name: "Cake", price: 150, img: "https://images.unsplash.com/photo-1517427294546-5aa121f68e8a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2FrZXxlbnwwfHwwfHx8MA%3D%3D"},

  // Drinks
  { id: 31,name: "Coca Cola", price: 40, img: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29rYSUyMGNvbGF8ZW58MHx8MHx8fDA%3D"},
  { id: 32,name: "Pepsi", price: 40, img: "https://images.unsplash.com/photo-1629203849820-fdd70d49c38e?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVwc2l8ZW58MHx8MHx8fDA%3D"},
  { id: 33,name: "Sprite", price: 35, img: "https://images.unsplash.com/photo-1680404005217-a441afdefe83?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3ByaXRlfGVufDB8fDB8fHww"},
  { id: 34,name: "Juice", price: 50, img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8anVpY2V8ZW58MHx8MHx8fDA%3D"},
  { id: 35,name: "Milkshake", price: 60, img: "https://images.unsplash.com/photo-1619158403521-ed9795026d47?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWlsa3NoYWtlfGVufDB8fDB8fHww"},
  { id: 36,name: "Coffee", price: 80, img: "https://media.istockphoto.com/id/2204371727/photo/a-world-inside-a-coffee-cup.webp?a=1&b=1&s=612x612&w=0&k=20&c=41bQOz7wN3KWIm4OMdA9JGyVp3slIaPUbh0rLC_Y_vI="},

];


const productGrid = document.getElementById("product-grid");
const cartCountElement = document.getElementById("cart-count");

// ✅ Load existing cart from localStorage
let cart = JSON.parse(localStorage.getItem("cartItems")) || [];
updateCartCount();

// ✅ Display Products
function loadProducts() {
  productGrid.innerHTML = "";
  products.forEach(prod => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${prod.img}" alt="${prod.name}">
      <h3>${prod.name}</h3>
      <p>Price: ₹${prod.price}</p>
      <button onclick="addToCart(${prod.id})">Add to Cart</button>
    `;
    productGrid.appendChild(div);
  });
}

// ✅ Add to Cart and save in localStorage
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  cart.push(product);
  localStorage.setItem("cartItems", JSON.stringify(cart));
  updateCartCount();
  alert(`${product.name} added to cart!`);
}

// ✅ Update navbar cart count
function updateCartCount() {
  cartCountElement.textContent = cart.length;
}

// ✅ Search Feature
function searchProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  productGrid.innerHTML = "";
  filtered.forEach(prod => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${prod.img}" alt="${prod.name}">
      <h3>${prod.name}</h3>
      <p>Price: ₹${prod.price}</p>
      <button onclick="addToCart(${prod.id})">Add to Cart</button>
    `;
    productGrid.appendChild(div);
  });
}

loadProducts();
