export function setupSearch() {
  const searchBar = document.querySelector('.search-bar');
  const searchButton = document.querySelector('.search-button');

  if (!searchBar || !searchButton) {
    return;
  }

  function search() {
    const query = searchBar.value.trim();

    window.location.href = query
      ? `index.html?search=${encodeURIComponent(query)}`
      : 'index.html';
  }

  searchButton.addEventListener('click', search);

  searchBar.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      search();
    }
  });
}
