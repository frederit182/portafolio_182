import { readStorage, writeStorage } from '../storage.js';

const key = 'portafolio-ritmo-v1';
const date = document.querySelector('#date');
const form = document.querySelector('#habit-form');
const list = document.querySelector('#habits');
const notice = document.querySelector('#notice');
const progress = document.querySelector('#progress');
const progressLabel = document.querySelector('#progress-label');
const seed = ['Leer 15 minutos', 'Caminar', 'Practicar JavaScript'];
let habits = readStorage(key, seed.map((name, id) => ({ id: String(id), name, done: {} })));

const today = new Date();
date.value = [today.getFullYear(), today.getMonth() + 1, today.getDate()]
  .map(part => String(part).padStart(2, '0')).join('-');
date.required = true;
let selectedDate = date.value;

function save(message) {
  notice.textContent = writeStorage(key, habits) ? message : 'El navegador no pudo guardar el cambio.';
}

function updateProgress() {
  const completed = habits.filter(habit => habit.done[selectedDate]).length;
  progress.max = habits.length || 1;
  progress.value = completed;
  progressLabel.textContent = `${completed} de ${habits.length} hábitos completados`;
  document.querySelector('#empty').hidden = habits.length > 0;
}

function render() {
  list.replaceChildren();
  for (const habit of habits) {
    const row = document.createElement('li');
    row.className = 'row';
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = Boolean(habit.done[selectedDate]);
    const name = document.createElement('span');
    name.textContent = habit.name;
    label.append(checkbox, name);
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) habit.done[selectedDate] = true;
      else delete habit.done[selectedDate];
      save('');
      updateProgress();
    });
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'subtle';
    remove.textContent = 'Eliminar';
    remove.setAttribute('aria-label', `Eliminar ${habit.name}`);
    remove.addEventListener('click', () => {
      habits = habits.filter(entry => entry.id !== habit.id);
      save('Hábito eliminado.');
      render();
      form.elements.habit.focus();
    });
    row.append(label, remove);
    list.append(row);
  }
  updateProgress();
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const name = form.elements.habit.value.trim();
  if (!name) {
    notice.textContent = 'Escribe un nombre para el hábito.';
    form.elements.habit.focus();
    return;
  }
  if (habits.some(habit => habit.name.toLowerCase() === name.toLowerCase())) {
    notice.textContent = 'Ya tienes un hábito con ese nombre.';
    form.elements.habit.focus();
    return;
  }
  habits.push({ id: crypto.randomUUID(), name, done: {} });
  save('Hábito agregado.');
  form.reset();
  render();
  form.elements.habit.focus();
});

date.addEventListener('change', () => {
  if (!date.value) date.value = selectedDate;
  selectedDate = date.value;
  render();
});

render();
date.disabled = false;
form.elements.habit.disabled = false;
form.querySelector('button').disabled = false;
