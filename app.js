const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

let laptops = [
  { id: 1, name: 'Apple MacBook Air 13', price: 120000, image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-select-20220606?wid=400&hei=300&fmt=jpeg' },
  { id: 2, name: 'ASUS VivoBook 15', price: 55000, image: 'https://placehold.co/400x250?text=ASUS+VivoBook' },
  { id: 3, name: 'Lenovo ThinkPad X1', price: 145000, image: 'https://placehold.co/400x250?text=Lenovo+ThinkPad' },
];

app.get('/laptops', (req, res) => res.json(laptops));

app.get('/laptops/:id', (req, res) => {
  const laptop = laptops.find(l => l.id == req.params.id);
  if (!laptop) return res.status(404).json({ error: 'Не найден' });
  res.json(laptop);
});

app.post('/laptops', (req, res) => {
  const { name, price } = req.body;
  if (!name || price === undefined)
    return res.status(400).json({ error: 'Укажите name и price' });
  const newLaptop = {
    id: Date.now(),
    name,
    price,
    image: 'https://placehold.co/400x250?text=' + encodeURIComponent(name),
  };
  laptops.push(newLaptop);
  res.status(201).json(newLaptop);
});

app.patch('/laptops/:id', (req, res) => {
  const laptop = laptops.find(l => l.id == req.params.id);
  if (!laptop) return res.status(404).json({ error: 'Не найден' });
  const { name, price } = req.body;
  if (name !== undefined) laptop.name = name;
  if (price !== undefined) laptop.price = price;
  res.json(laptop);
});

app.delete('/laptops/:id', (req, res) => {
  const exists = laptops.find(l => l.id == req.params.id);
  if (!exists) return res.status(404).json({ error: 'Не найден' });
  laptops = laptops.filter(l => l.id != req.params.id);
  res.json({ message: 'Удалён' });
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});
