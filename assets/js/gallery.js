fetch('../assets/data/metadata.json')
    .then(res => res.json())
    .then(data => {
      const images = data[PAGE_SECTION];

      // ── STEP 1: BUILD FILTER BUTTONS ──────────────────────
      const categories = [...new Set(images.map(img => img.category))];
      const filterBar = document.getElementById('filters');
      filterBar.innerHTML = `<button class="active" data-filter="*">All</button>`;
      categories.forEach(cat => {
        const label = images.find(i => i.category === cat).label;
        filterBar.innerHTML += `<button data-filter=".${cat}">${label}</button>`;
      });

      // ── STEP 2: BUILD GRID ITEMS SAFELY ───────────────────
      const grid = document.getElementById('grid');

      images.forEach(img => {
        const item = document.createElement('div');
        item.className = `grid-item ${img.category}`;

        const image = document.createElement('img');
        image.src = `../assets/images/${PAGE_SECTION}/${img.file}`;
        image.alt = img.alt;

        item.appendChild(image);
        grid.appendChild(item);
      });

      // ── STEP 3: INIT ISOTOPE AFTER IMAGES LOAD ────────────
      imagesLoaded(grid, function () {
        var iso = new Isotope(grid, {
          itemSelector: '.grid-item',
          percentPosition: true,
          layoutMode: 'masonry',
          masonry: {
            columnWidth: '.grid-sizer',
            gutter: 16
          },
        });

        // ── STEP 4: WIRE UP FILTER CLICKS ───────────────────
        filterBar.querySelectorAll('button').forEach(btn => {
          btn.addEventListener('click', function () {

            // Update active button
            filterBar.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            iso.arrange({filter: this.dataset.filter});
          });
        });
      });
    });