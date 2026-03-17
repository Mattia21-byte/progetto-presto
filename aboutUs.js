const opener = document.querySelector('.opener');
const circle = document.querySelector('.circle');

const cardImg = document.querySelector('.card-img');
const cardName = document.querySelector('#cardName');
const cardDescription = document.querySelector('#cardDescription');

const teachers = [
  { name: 'mattia', description: 'docente front-end', url: 'https://picsum.photos/300?1' },
  { name: 'claudia', description: 'docente back-end', url: 'https://picsum.photos/300?2' },
  { name: 'mirco', description: 'docente java', url: 'https://picsum.photos/300?3' },
  { name: 'muzio', description: 'docente cybersecurity', url: 'https://picsum.photos/300?4' }
];

// card iniziale sempre visibile
cardImg.style.backgroundImage = `url(${teachers[0].url})`;
cardName.textContent = teachers[0].name;
cardDescription.textContent = teachers[0].description;

// il pallino centrale NON deve avere immagini
opener.style.backgroundImage = 'none';

// creo i 4 pallini esterni
teachers.forEach((teacher) => {
  const div = document.createElement('div');
  div.classList.add('moved');
  div.style.backgroundImage = `url(${teacher.url})`;
  circle.appendChild(div);
});

const movedDivs = document.querySelectorAll('.moved');
let open = false;

// apertura/chiusura: sopra, destra, sotto, sinistra
opener.addEventListener('click', () => {
  if (!open) {
    movedDivs[0].style.transform = `translate(-50%, calc(-50% - 120px))`; // sopra
    movedDivs[1].style.transform = `translate(calc(-50% + 120px), -50%)`; // destra
    movedDivs[2].style.transform = `translate(-50%, calc(-50% + 120px))`; // sotto
    movedDivs[3].style.transform = `translate(calc(-50% - 120px), -50%)`; // sinistra

    open = true;
  } else {
    movedDivs.forEach((el) => {
      el.style.transform = `translate(-50%, -50%)`;
    });

    open = false;
  }
});

// click sui pallini: cambia solo la card
movedDivs.forEach((el, i) => {
  el.addEventListener('click', () => {
    const t = teachers[i];
    cardImg.style.backgroundImage = `url(${t.url})`;
    cardName.textContent = t.name;
    cardDescription.textContent = t.description;
  });
});