const stage = document.getElementById('stage');
const toggle = document.getElementById('toggle');
const headline = document.getElementById('headline');
const subtext = document.getElementById('subtext');
const eyebrow = document.getElementById('eyebrow');
let revealed = false;

toggle.addEventListener('click', () => {
  revealed = !revealed;
  stage.classList.toggle('revealed', revealed);
  toggle.setAttribute('aria-pressed', String(revealed));
  eyebrow.textContent = revealed ? 'THE FEELINGS WE HIDE' : 'THE FACE WE SHOW';
  headline.textContent = revealed ? 'Not everything is fine.' : 'Everything is fine.';
  subtext.textContent = revealed
    ? 'Behind the smile can be pressure, fear, and thoughts no one sees.'
    : 'Sometimes a smile is just the surface.';
  toggle.innerHTML = revealed ? 'Put the smile back <span aria-hidden="true">↗</span>' : 'Look beneath the surface <span aria-hidden="true">↗</span>';
});
