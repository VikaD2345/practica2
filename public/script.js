let laptops = [
  {
    id: 1,
    name: 'Apple MacBook Air 13',
    price: 120000,
    image: 'orig.jpg',
    description: 'Лёгкий и мощный ноутбук для работы'
  },
  {
    id: 2,
    name: 'ASUS VivoBook 15',
    price: 55000,
    image: '600009643424b0.jpg',
    description: 'Отличный выбор для учёбы и офиса'
  },
  {
    id: 3,
    name: 'Lenovo ThinkPad X1',
    price: 145000,
    image: '600020207950b11.jpg',
    description: 'Профессиональный ноутбук для бизнеса'
  },
];

// 1. Показать все товары
function renderLaptops() {
  const list = document.getElementById('laptopList');
  list.innerHTML = '';
  laptops.forEach(laptop => {
    list.innerHTML += `
      <div class="product-card">
        <img class="product-card__image" src="${laptop.image}" alt="${laptop.name}"/>
        <h2 class="product-card__title">${laptop.name}</h2>
        <p class="product-card__description">${laptop.description}</p>
        <p class="product-card__price">${laptop.price.toLocaleString()} рублей</p>
        <button class="product-card__button" onclick="viewById(${laptop.id})">🔍 Подробнее</button>
        <button class="product-card__button" onclick="editLaptop(${laptop.id})">✏️ Редактировать</button>
        <button class="product-card__button product-card__button--danger" onclick="deleteLaptop(${laptop.id})">🗑 Удалить</button>
      </div>
    `;
  });
}

// 2. Просмотр товара по id
function viewById(id) {
  const laptop = laptops.find(l => l.id === id);
  if (!laptop) return alert('Товар не найден!');
  alert(
    `🔍 Товар #${laptop.id}\n` +
    `Название: ${laptop.name}\n` +
    `Цена: ${laptop.price.toLocaleString()} рублей\n` +
    `Описание: ${laptop.description}`
  );
}

// 3. Добавить товар
function addLaptop() {
  const name = document.getElementById('nameInput').value.trim();
  const price = Number(document.getElementById('priceInput').value);
  if (!name || !price) return alert('Заполните все поля!');
  laptops.push({
    id: Date.now(),
    name,
    price,
    image: 'orig.jpg',
    description: 'Современный ноутбук для работы и учёбы'
  });
  document.getElementById('nameInput').value = '';
  document.getElementById('priceInput').value = '';
  renderLaptops();
}

// 4. Редактировать товар
function editLaptop(id) {
  const laptop = laptops.find(l => l.id === id);
  const newName = prompt('Новое название:', laptop.name);
  const newPrice = prompt('Новая цена:', laptop.price);
  if (newName) laptop.name = newName;
  if (newPrice) laptop.price = Number(newPrice);
  renderLaptops();
}

// 5. Удалить товар
function deleteLaptop(id) {
  if (!confirm('Удалить товар?')) return;
  laptops = laptops.filter(l => l.id !== id);
  renderLaptops();
}

renderLaptops();
