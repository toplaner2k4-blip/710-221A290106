
const products = [
  { id: 1, name: 'Laptop Dell XPS', price: 1500, description: 'Máy tính xách tay cao cấp với màn hình 4K.' },
  { id: 2, name: 'Điện Thoại iPhone 14', price: 1000, description: 'Smartphone mới nhất từ Apple.' },
  { id: 3, name: 'Tai Nghe Sony WH-1000XM5', price: 400, description: 'Tai nghe chống ồn không dây.' },
  { id: 4, name: 'Màn Hình Samsung 4K', price: 600, description: 'Màn hình cong 32 inch độ phân giải cao.' },
  { id: 5, name: 'Bàn Phím Cơ Razer', price: 150, description: 'Bàn phím gaming với switch cơ học.' },
  { id: 6, name: 'Chuột Logitech MX Master', price: 100, description: 'Chuột văn phòng đa năng.' } // Thêm 1 để demo
];

const productList = document.getElementById('product-list');
const searchInput = document.getElementById('search-input');
const errorMessage = document.getElementById('error-message');

function renderProducts(filteredProducts) {
  productList.innerHTML = ''; 
  if (filteredProducts.length === 0) {
    errorMessage.classList.remove('hidden');
  } else {
    errorMessage.classList.add('hidden');
    filteredProducts.forEach(product => {
      const item = document.createElement('div');
      item.classList.add('product-item');
      item.innerHTML = `
        <h2>${product.name}</h2>
        <p>Giá: $${product.price}</p>
        <p>${product.description}</p>
      `;
      productList.appendChild(item);
    });
  }
}

searchInput.addEventListener('input', (e) => {
  const query = e.target.value.trim().toLowerCase();
  const filtered = products.filter(product => 
    product.name.toLowerCase().includes(query) 
  );
  renderProducts(filtered);
});

renderProducts(products);