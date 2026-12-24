const products = [
  { id: 1, name: "เสื้อยืดแฟชั่น", price: 199, category: "เสื้อ", icon: "https://unsplash.com/s/photos/t-shirt" },
  { id: 2, name: "เสื้อครอป", price: 159, category: "เสื้อ", icon: "https://unsplash.com/s/photos/crop-top" },
  { id: 3, name: "กางเกงยีนส์", price: 299, category: "กางเกง", icon: "https://unsplash.com/s/photos/jeans" },
  { id: 4, name: "กระเป๋าสะพาย", price: 259, category: "กระเป๋า", icon: "https://unsplash.com/s/photos/shoulder-bag" },
  { id: 5, name: "รองเท้าผ้าใบ", price: 399, category: "รองเท้า", icon: "https://unsplash.com/s/photos/sneakers" },
  { id: 6, name: "กระเป๋าถือ", price: 199, category: "กระเป๋า", icon: "https://unsplash.com/s/photos/handbag" }
  { id: 7, name: "กำไลทองสลับเงิน", price: 159, category: "เครื่องประดับ", icon: pic(12194240) },
  { id: 8, name: "กำไลข้อมือเงิน", price: 189, category: "เครื่องประดับ", icon: pic(16438681) },
  { id: 9, name: "สร้อยคอทองจี้", price: 259, category: "เครื่องประดับ", icon: pic(13292955) },
  { id: 10, name: "เซ็ตสร้อยคอทอง", price: 299, category: "เครื่องประดับ", icon: pic(4735892) },
  { id: 11, name: "แหวนเพชรแฟชั่น", price: 179, category: "เครื่องประดับ", icon: pic(5370703) },
  { id: 12, name: "แหวนเพชรหรู", price: 229, category: "เครื่องประดับ", icon: pic(6358515) },
  { id: 13, name: "นาฬิกาทองสายหนัง", price: 590, category: "เครื่องประดับ", icon: pic(10347090) },
  { id: 14, name: "นาฬิกาสายหนังดำ", price: 490, category: "เครื่องประดับ", icon: pic(16093251) }
];

let cart = [];
let selectedCategory = "ทั้งหมด";

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");

// แสดงสินค้า
function showProducts() {
  const keyword = searchInput.value.toLowerCase();

  const filtered = products.filter(product => {
    const matchCategory =
      selectedCategory === "ทั้งหมด" ||
      product.category === selectedCategory;

    const matchSearch =
      product.name.toLowerCase().includes(keyword);

    return matchCategory && matchSearch;
  });

  productList.innerHTML = "";

  if (filtered.length === 0) {
    productList.innerHTML =
      '<p class="text-center text-muted">ไม่พบสินค้า</p>';
    return;
  }

  filtered.forEach(product => {
    productList.innerHTML += `
      <div class="col-6 col-md-4">
        <div class="card product-card">
          <div class="product-image">${product.icon}</div>
          <div class="card-body">
            <h6>${product.name}</h6>
            <p class="product-price">${product.price} บาท</p>
            <button class="btn btn-pink btn-sm w-100"
              onclick="addToCart(${product.id})">
              <i class="bi bi-cart-plus"></i> เพิ่มลงตะกร้า
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

// เลือกหมวดหมู่
document.querySelectorAll(".btn-category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".btn-category")
      .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
    selectedCategory = button.dataset.category;
    showProducts();
  });
});

// ค้นหาสินค้า
searchInput.addEventListener("input", showProducts);

// เพิ่มสินค้าลงตะกร้า
function addToCart(id) {
  const item = cart.find(product => product.id === id);

  if (item) {
    item.quantity++;
  } else {
    const product = products.find(product => product.id === id);
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
}

// เปลี่ยนจำนวนสินค้า
function changeQty(id, amount) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  renderCart();
}

// แสดงตะกร้าสินค้า
function renderCart() {
  const cartList = document.getElementById("cartList");
  const totalPrice = document.getElementById("totalPrice");
  const cartCount = document.getElementById("cartCount");

  cartList.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    count += item.quantity;

    cartList.innerHTML += `
      <div class="cart-item">
        <div class="d-flex justify-content-between">
          <div>
            <strong>${item.icon} ${item.name}</strong>
            <p class="mb-1">${item.price} บาท</p>
          </div>
          <div>
            <button class="quantity-btn"
              onclick="changeQty(${item.id}, -1)">-</button>
            <span class="mx-2">${item.quantity}</span>
            <button class="quantity-btn"
              onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
      </div>
    `;
  });

  if (cart.length === 0) {
    cartList.innerHTML =
      '<p class="text-center text-muted">ยังไม่มีสินค้าในตะกร้า</p>';
  }

  totalPrice.textContent = total;
  cartCount.textContent = count;
}

// ยืนยันการสั่งซื้อ
document.getElementById("confirmOrder")
  .addEventListener("click", () => {
    if (cart.length === 0) {
      alert("กรุณาเลือกสินค้าก่อนสั่งซื้อ");
      return;
    }

    alert("สั่งซื้อสินค้าเรียบร้อยแล้ว 💗");

    cart = [];
    renderCart();

    const modal = bootstrap.Modal.getInstance(
      document.getElementById("checkoutModal")
    );

    modal.hide();
  });

// เริ่มต้นแสดงสินค้า
showProducts();
renderCart();
