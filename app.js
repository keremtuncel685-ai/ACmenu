(() => {
  const sourceData = window.MENU_DATA || { wines: [], food: [] };
  const baseWineCount = sourceData.wines.length;
  const wineEdits = JSON.parse(
    localStorage.getItem('artsCraftsWineEdits') || '{}'
  );
  const savedWines = JSON.parse(
    localStorage.getItem('artsCraftsAddedWines') || '[]'
  );

  const data = {
    ...sourceData,
    wines: sourceData.wines
      .map((wine, index) => ({ ...wine, ...(wineEdits[index] || {}) }))
      .concat(savedWines)
  };

  const state = { section: 'wines', filter: 'Tümü', query: '' };
  const $ = selector => document.querySelector(selector);
  const cards = $('#cards');
  const filters = $('#filters');
  const wineForm = $('#wine-form');
  const showWineFormButton = $('#show-wine-form');
  let editingWineIndex = null;

  const escapeHTML = (value = '') =>
    String(value).replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);

  $('#wine-count').textContent = data.wines.length;
  $('#food-count').textContent = data.food.length;

  const categories = [
    'Tümü',
    ...new Set(data.wines.map(wine => wine.type).filter(Boolean))
  ];

  function renderFilters() {
    filters.hidden = state.section !== 'wines' || categories.length < 2;

    filters.innerHTML = state.section === 'wines'
      ? categories.map(type => `
          <button
            class="filter ${type === state.filter ? 'active' : ''}"
            data-filter="${escapeHTML(type)}"
          >${escapeHTML(type)}</button>
        `).join('')
      : '';
  }

  function wineCard(wine) {
    const grapes = (wine.grapes || [])
      .map(grape => `<span class="grape">${escapeHTML(grape)}</span>`)
      .join('');

    const wineIndex = data.wines.indexOf(wine);

    return `
      <article class="card">
        <div class="card-top">
          <span class="type">
            ${escapeHTML(wine.type || 'Şarap')}${wine.serving
              ? ` · ${escapeHTML(wine.serving)}`
              : ''}
          </span>
          <span class="origin">${escapeHTML(wine.region || '')}</span>
        </div>

        <h3>${escapeHTML(wine.name)}</h3>

        ${wine.producer
          ? `<p class="producer">${escapeHTML(wine.producer)}</p>`
          : ''}

        <div class="grapes">
          <span class="grape-label">ÜZÜMLER</span>
          ${grapes || '<span class="producer">Menüde belirtilmemiş</span>'}
        </div>

        ${wine.description
          ? `<p class="description">${escapeHTML(wine.description)}</p>`
          : ''}

        <button
          class="edit-wine-button"
          type="button"
          data-edit-wine="${wineIndex}"
        >Düzenle</button>
      </article>
    `;
  }

  function foodCard(food) {
    return `
      <article class="card food-card">
        <div class="card-top">
          <span class="type">${escapeHTML(food.category || 'Yemek')}</span>
        </div>
        <h3>${escapeHTML(food.name)}</h3>
        ${food.ingredients
          ? `<p class="food-details"><b>İçindekiler:</b> ${escapeHTML(food.ingredients)}</p>`
          : ''}
        ${food.description
          ? `<p class="description">${escapeHTML(food.description)}</p>`
          : ''}
      </article>
    `;
  }

  function render() {
    renderFilters();

    const isWine = state.section === 'wines';
    const title = isWine ? 'Şaraplar' : 'Yemekler';

    $('#section-title').textContent = title;
    $('#section-eyebrow').textContent = isWine
      ? 'ŞARAP REHBERİ'
      : 'MUTFAK REHBERİ';

    const source = isWine ? data.wines : data.food;

    const list = source.filter(item => {
      const matchesType =
        !isWine || state.filter === 'Tümü' || item.type === state.filter;

      const haystack = [
        item.name,
        item.type,
        item.producer,
        item.region,
        ...(item.grapes || []),
        item.category,
        item.ingredients,
        item.description
      ]
        .join(' ')
        .toLocaleLowerCase('tr');

      return matchesType &&
        haystack.includes(state.query.toLocaleLowerCase('tr'));
    });

    $('#result-count').textContent = `${list.length} kayıt`;
    cards.innerHTML = list.map(isWine ? wineCard : foodCard).join('');
    $('#empty').hidden = list.length !== 0;
  }

  document.querySelectorAll('.tab').forEach(button => {
    button.addEventListener('click', () => {
      state.section = button.dataset.section;
      state.filter = 'Tümü';

      document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.toggle('active', tab === button);
      });

      render();
    });
  });

  filters.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;

    state.filter = button.dataset.filter;
    render();
  });

  $('#search').addEventListener('input', event => {
    state.query = event.target.value.trim();
    render();
  });

  showWineFormButton.addEventListener('click', () => {
    editingWineIndex = null;
    wineForm.reset();
    wineForm.hidden = false;
    wineForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  cards.addEventListener('click', event => {
    const editButton = event.target.closest('[data-edit-wine]');
    if (!editButton) return;

    editingWineIndex = Number(editButton.dataset.editWine);
    const wine = data.wines[editingWineIndex];

    wineForm.elements.namedItem('name').value = wine.name || '';
    wineForm.elements.namedItem('type').value = wine.type || '';
    wineForm.elements.namedItem('producer').value = wine.producer || '';
    wineForm.elements.namedItem('region').value = wine.region || '';
    wineForm.elements.namedItem('grapes').value =
      (wine.grapes || []).join(', ');
    wineForm.elements.namedItem('serving').value = wine.serving || '';

    wineForm.hidden = false;
    wineForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  wineForm.addEventListener('submit', event => {
    event.preventDefault();

    const formData = new FormData(wineForm);
    const updatedWine = {
      name: formData.get('name').trim(),
      type: formData.get('type'),
      producer: formData.get('producer').trim(),
      region: formData.get('region').trim(),
      grapes: formData.get('grapes')
        .split(',')
        .map(grape => grape.trim())
        .filter(Boolean),
      serving: formData.get('serving').trim()
    };

    if (editingWineIndex === null) {
      data.wines.push(updatedWine);

      const addedWines = JSON.parse(
        localStorage.getItem('artsCraftsAddedWines') || '[]'
      );
      addedWines.push(updatedWine);

      localStorage.setItem(
        'artsCraftsAddedWines',
        JSON.stringify(addedWines)
      );
    } else {
      data.wines[editingWineIndex] = updatedWine;

      if (editingWineIndex < baseWineCount) {
        const edits = JSON.parse(
          localStorage.getItem('artsCraftsWineEdits') || '{}'
        );

        edits[editingWineIndex] = updatedWine;

        localStorage.setItem(
          'artsCraftsWineEdits',
          JSON.stringify(edits)
        );
      } else {
        const addedWines = JSON.parse(
          localStorage.getItem('artsCraftsAddedWines') || '[]'
        );

        addedWines[editingWineIndex - baseWineCount] = updatedWine;

        localStorage.setItem(
          'artsCraftsAddedWines',
          JSON.stringify(addedWines)
        );
      }
    }

    $('#wine-count').textContent = data.wines.length;

    state.section = 'wines';
    state.filter = 'Tümü';

    document.querySelectorAll('.tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.section === 'wines');
    });

    editingWineIndex = null;
    wineForm.reset();
    wineForm.hidden = true;
    render();
  });

  render();
})();