import './store.css';
  import { createIcons, Search, UserRound, ShoppingBag, Menu, X } from 'lucide';
  import { model } from './model.js';
  import { authentication } from './firebase.js';
  import { catalogView, cartView, accountView } from './views.js';

  const app = document.querySelector('#app');

  app.innerHTML = `
    <div class="announcement">Free shipping on coffee makers</div>
    <header class="site-header"><div class="header-main wrap">
      <button class="icon-button menu-button" aria-label="Open menu" aria-expanded="false" data-menu><i data-lucide="menu"></i></button>
      <a class="brand" href="#/" aria-label="Brew and Co home">brew<span>&</span>co<span class="brand-dot">.</span></a>
      <nav class="main-nav" aria-label="Main navigation"><a href="#/">Coffee Makers</a><a href="#/">Coffee</a><a href="#/">Accessories</a><a href="#/">Deals</a></nav>
      <div class="header-actions"><a class="icon-button search-icon" href="#products" aria-label="Browse coffee makers"><i data-lucide="search"></i></a><a class="icon-button" href="#/login" aria-label="My account" title="My account"><i data-lucide="user-round"></i></a><a class="icon-button cart-link" href="#/cart" aria-label="Shopping cart" title="Shopping cart"><i data-lucide="shopping-bag"></i><span id="cart-count">0</span></a></div>
    </div><div class="nav-mobile" hidden><a href="#/">Coffee Makers</a><a href="#/">Coffee</a><a href="#/">Accessories</a><a href="#/">Deals</a></div></header>
    <main id="view"></main>
    <footer class="site-footer"><div class="wrap footer-inner"><div class="footer-brand"><a class="brand" href="#/">brew<span>&</span>co<span class="brand-dot">.</span></a><p>Good coffee, made simple.</p></div><div><h2>SHOP</h2><a href="#/">Coffee Makers</a><a href="#/">Coffee</a><a href="#/">Accessories</a></div><div><h2>HELP</h2><a href="#/">Contact Us</a><a href="#/">Shipping & Returns</a><a href="#/">FAQs</a></div><div><h2>ABOUT</h2><a href="#/">Our Story</a><a href="#/login">Account</a><a href="#/">Privacy</a></div></div><div class="wrap footer-bottom">© 2026 Brew & Co. An educational storefront.</div></footer>
    <div class="toast" role="status" aria-live="polite"></div>`;

  const view = document.querySelector('#view');
  const toast = document.querySelector('.toast');
  let toastTimer;

  function renderIcons() {
    createIcons({ icons: { Search, UserRound, ShoppingBag, Menu, X } });
  }

  function route() {
    return location.hash.startsWith('#/') ? location.hash.slice(2).split('?')[0] : '';
  }

  function render() {
    const page = route();
    if (page === 'cart') view.innerHTML = cartView(model.cartProducts());
    else if (page === 'login' || page === 'register') view.innerHTML = accountView(model.user, page);
    else view.innerHTML = catalogView(model.products);
    document.querySelector('#cart-count').textContent = model.cart.length;
    document.querySelector('.cart-link').setAttribute('aria-label', `Shopping cart, ${model.cart.length} items`);
    document.title = `${page === 'cart' ? 'Shopping Cart' : page === 'login' || page === 'register' ? 'My Account' : 'Coffee Makers'} | Brew & Co`;
    renderIcons();
  }

  function notify(message) {
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2500);
  }

  app.addEventListener('click', async (event) => {
    const buy = event.target.closest('[data-buy]');
    const remove = event.target.closest('[data-remove]');
    if (buy) {
      model.add(buy.dataset.buy);
      document.querySelector('#cart-count').textContent = model.cart.length;
      document.querySelector('.cart-link').setAttribute('aria-label', `Shopping cart, ${model.cart.length} items`);
      notify('Added to your cart');
    } else if (remove) {
      model.remove(Number(remove.dataset.remove));
      render();
    } else if (event.target.closest('[data-clear]')) {
      model.clear();
      render();
    } else if (event.target.closest('[data-signout]')) {
      try { await authentication.signOut(); notify('You have signed out'); } catch { notify('Unable to sign out. Please try again.'); }
    } else if (event.target.closest('[data-menu]')) {
      const menu = document.querySelector('.nav-mobile');
      menu.hidden = !menu.hidden;
      document.querySelector('[data-menu]').setAttribute('aria-expanded', String(!menu.hidden));
    } else if (event.target.closest('.nav-mobile a')) {
      document.querySelector('.nav-mobile').hidden = true;
      document.querySelector('[data-menu]').setAttribute('aria-expanded', 'false');
    }
  });

  app.addEventListener('submit', async (event) => {
    if (event.target.id !== 'auth-form') return;
    event.preventDefault();
    const form = event.target;
    const button = form.querySelector('button');
    const error = form.querySelector('#auth-error');
    const values = new FormData(form);
    button.disabled = true;
    error.textContent = '';
    try {
      const action = form.dataset.mode === 'register' ? authentication.createAccount : authentication.signIn;
      await action(String(values.get('email')).trim(), String(values.get('password')));
      location.hash = '#/login';
      notify('You are signed in');
    } catch (failure) {
      const messages = {
        'auth/email-already-in-use': 'An account with this email already exists.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/weak-password': 'Please choose a stronger password.',
        'auth/invalid-credential': 'Incorrect email or password.',
        'auth/too-many-requests': 'Too many attempts. Please try again later.',
        'auth/operation-not-allowed': 'Email and password sign-in is not enabled for this project.',
        'auth/network-request-failed': 'Network error. Please check your connection.',
      };
      error.textContent = messages[failure.code] || 'Unable to sign in. Please check your details and try again.';
    } finally {
      button.disabled = false;
    }
  });

  window.addEventListener('hashchange', () => {
    if (location.hash === '#products') {
      if (!document.querySelector('#products')) {
        view.innerHTML = catalogView(model.products);
        renderIcons();
      }
      document.querySelector('#products')?.scrollIntoView();
      return;
    }
    render();
    window.scrollTo(0, 0);
  });

  authentication.observe((user) => { model.user = user; if (route() === 'login' || route() === 'register') render(); });
  render();
