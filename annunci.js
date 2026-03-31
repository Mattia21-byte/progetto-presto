fetch('./annunci2.json')
  .then((response) => response.json())
  .then((data) => {
    data.sort((a, b) => a.price - b.price);

    let radioWrapper = document.querySelector('#radioWrapper');
    let cardWrapper = document.querySelector('#cardWrapper');
    let priceInput = document.querySelector('#priceInput');
    let priceValue = document.querySelector('#priceValue');
    let wordInput = document.querySelector('#wordInput');

    function radioCreate() {
      let categories = data.map((annuncio) => annuncio.category);
      let uniqueCategories = Array.from(new Set(categories));

      uniqueCategories.unshift('Tutti');

      radioWrapper.innerHTML = '';

      uniqueCategories.forEach((category, i) => {
        let div = document.createElement('div');
        div.classList.add('form-check');

        div.innerHTML = `
          <input class="form-check-input" type="radio" name="categories" id="${category}" value="${category}" ${i == 0 ? 'checked' : ''}>
          <label class="form-check-label" for="${category}">
            ${category}
          </label>
        `;

        radioWrapper.appendChild(div);
      });
    }

    radioCreate();

    function truncateWord(string) {
      if (!string) return '';

      if (string.length > 15) {
        return string.slice(0, 15) + '...';
      } else {
        return string;
      }
    }

    function showCards(array) {
      cardWrapper.innerHTML = '';

      array.forEach((annuncio, i) => {
        let div = document.createElement('div');
        div.classList.add('card-custom');
        div.innerHTML = `
          <img src="https://picsum.photos/${300 + i}" alt="immagine casuale" class="img-fluid img-card">
          <p class="h2" title="${annuncio.name}">${truncateWord(annuncio.name)}</p>
          <p class="h4">${annuncio.category}</p>
          <p class="lead">${annuncio.price}€</p>
        `;

        cardWrapper.appendChild(div);
      });
    }

    showCards(data);

    let radioButtons = document.querySelectorAll('.form-check-input');

    function filterByCategory(array) {
      let arrayFromNodeList = Array.from(radioButtons);
      let button = arrayFromNodeList.find((bottone) => bottone.checked);

      if (!button) {
        return array;
      }

      let categoria = button.value;

      if (categoria != 'Tutti') {
        let filtered = array.filter((annuncio) => annuncio.category == categoria);
        return filtered;
      } else {
        return array;
      }
    }

    function setPriceInput(array) {
      if (array.length == 0) {
        priceInput.max = 0;
        priceInput.value = 0;
        priceValue.innerHTML = 0;
        return;
      }

      let prices = array.map((annuncio) => +annuncio.price);
      prices.sort((a, b) => a - b);

      let maxPrice = Math.ceil(prices.pop());

      priceInput.max = maxPrice;
      priceInput.value = maxPrice;
      priceValue.innerHTML = maxPrice;
    }

    setPriceInput(filterByCategory(data));

    function filterByPrice(array) {
      let filtered = array.filter((annuncio) => +annuncio.price <= priceInput.value);
      return filtered;
    }

    function filterByWord(array) {
      let filtered = array.filter((annuncio) =>
        annuncio.name.toLowerCase().includes(wordInput.value.toLowerCase())
      );
      return filtered;
    }

    function globalFilter() {
      let filteredByCategory = filterByCategory(data);
      let filteredByPrice = filterByPrice(filteredByCategory);
      let filteredByWord = filterByWord(filteredByPrice);

      showCards(filteredByWord);
    }

    radioButtons.forEach((button) => {
      button.addEventListener('click', () => {
        setPriceInput(filterByCategory(data));
        globalFilter();
      });
    });

    priceInput.addEventListener('input', () => {
      priceValue.innerHTML = priceInput.value;
      globalFilter();
    });

    wordInput.addEventListener('input', () => {
      globalFilter();
    });
  });