const input = document.querySelector('.name-input');
const btn = document.querySelector('.greet-btn');
const greeting = document.querySelector('.greeting');

btn.addEventListener('click', () => {
  const name = input.value.trim() || 'world';
  greeting.textContent = 'Hello, ' + name + '!';
});
