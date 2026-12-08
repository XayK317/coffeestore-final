import products from './products.json';

const CART_KEY = 'coffeestore-cart';

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter((id) => products.some((product) => product.id === id)) : [];
  } catch {
    return [];
  }
}

export const model = {
  products,
  cart: readCart(),
  user: null,
  add(id) {
    if (!products.some((product) => product.id === id)) return;
    this.cart.push(id);
    this.save();
  },
  remove(index) {
    this.cart.splice(index, 1);
    this.save();
  },
  clear() {
    this.cart = [];
    this.save();
  },
  save() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(this.cart)); } catch { return; }
  },
  cartProducts() {
    return this.cart.map((id) => products.find((product) => product.id === id));
  },
};