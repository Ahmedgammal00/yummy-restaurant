'use strict';

const byId = id => document.getElementById(id);
const dishImage = item => 'images/menu/menu-item-' + item.id + '.webp';
const wrap = (n, length) => (n + length) % length;

const nav = byId('nav');
const toggle = byId('toggle');
function showNav(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
toggle.onclick = () => showNav(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) showNav(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showNav(false);
    toggle.focus();
  }
});

let featured = 0;
function cycleDish(step) {
  featured = wrap(featured + step, menu.length);
  const item = menu[featured];
  byId('dish').src = dishImage(item);
  byId('dish').alt = item.name;
  byId('dish-name').textContent = item.name;
  byId('counter').textContent = [featured + 1, menu.length].map(n => String(n).padStart(2, '0')).join(' / ');
}
byId('prev').onclick = () => cycleDish(-1);
byId('next').onclick = () => cycleDish(1);
cycleDish(0);

function card(item) {
  const article = document.createElement('article');
  const image = new Image();
  image.loading = 'lazy';
  image.alt = '';
  image.src = dishImage(item);
  const name = document.createElement('h3');
  const price = document.createElement('span');
  price.textContent = '$' + item.price.toFixed(2);
  name.append(item.name, price);
  const description = document.createElement('p');
  description.textContent = item.note;
  article.append(image, name, description);
  return article;
}

function filterMenu(group) {
  for (const button of byId('filters').children) {
    button.setAttribute('aria-pressed', String(group === button.textContent));
  }
  const dishes = menu.filter(item => group === 'All' || item.group === group);
  byId('plates').replaceChildren(...dishes.map(card));
}
for (const group of new Set(['All', ...menu.map(item => item.group)])) {
  const button = document.createElement('button');
  button.textContent = group;
  button.onclick = () => filterMenu(group);
  byId('filters').append(button);
}
filterMenu('All');

const photos = [
  'Tables set for dinner', 'At the counter', 'A quiet evening', 'The dining room',
  'Lunch with friends', 'Behind the bar', 'An afternoon get-together', 'A toast on the terrace'
];
let currentPhoto = 0;
const lightbox = byId('lightbox');
const photoUrl = index => 'images/gallery/gallery-' + (index + 1) + '.webp';
function showPhoto(index) {
  currentPhoto = wrap(index, photos.length);
  byId('large').src = photoUrl(currentPhoto);
  byId('large').alt = photos[currentPhoto];
  byId('caption').textContent = photos[currentPhoto] + ' · ' + (currentPhoto + 1) + '/' + photos.length;
}
photos.forEach((name, index) => {
  const opener = document.createElement('button');
  const photo = new Image();
  photo.loading = 'lazy';
  photo.src = photoUrl(index);
  photo.alt = name;
  opener.append(photo);
  opener.onclick = () => {
    showPhoto(index);
    lightbox.showModal();
  };
  byId('photos').append(opener);
});
byId('back').onclick = () => showPhoto(currentPhoto - 1);
byId('forward').onclick = () => showPhoto(currentPhoto + 1);
lightbox.onkeydown = event => {
  if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
  if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
};

const date = byId('date');
const time = byId('time');
const guests = byId('guests');
const output = byId('summary');
for (let hour = 12; hour <= 21; hour++) {
  time.add(new Option((hour % 12 || 12) + ' pm', hour, false, hour === 18));
}
for (let count = 1; count <= 12; count++) {
  guests.add(new Option(count, count, false, count === 2));
}

function localDate(now) {
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map(n => String(n).padStart(2, '0')).join('-');
}
document.querySelectorAll('[data-plan]').forEach(button => {
  button.onclick = () => {
    date.min = localDate(new Date());
    byId('planner').showModal();
  };
});
byId('plan-form').oninput = () => { output.textContent = ''; };
byId('plan-form').onsubmit = event => {
  event.preventDefault();
  const when = new Date(date.value + 'T' + time.value + ':00');
  if (when.getDay() === 1) {
    output.textContent = 'We’re closed on Mondays. Pick another day.';
  } else if (when <= new Date()) {
    output.textContent = 'Choose a time in the future.';
  } else {
    const formatted = when.toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' });
    output.textContent = 'Yummy · ' + formatted + ' · Party of ' + guests.value + '.';
  }
};
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  };
}
