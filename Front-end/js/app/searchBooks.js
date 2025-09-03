document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchBookInput");
  const tableBody = document.getElementById("booksTableBody");

  const filterBooksByISBN = () => {
    const filterValue = searchInput.value.trim().toLowerCase();
    const rows = tableBody.querySelectorAll("tr");

    rows.forEach((row) => {
      const isbnCell = row.children[1]?.textContent.trim().toLowerCase();
      row.style.display = isbnCell && isbnCell.includes(filterValue) ? "" : "none";
    });
  };

  if (searchInput) {
    searchInput.addEventListener("input", filterBooksByISBN);
  }
});

window.showBookSearchField = () => {
  const searchContainer = document.getElementById("searchBookContainer");
  const tableBody = document.getElementById("booksTableBody");

  if (searchContainer && tableBody) {
    if (tableBody.children.length > 0) {
      searchContainer.classList.remove('d-none');
    } else {
      searchContainer.classList.add('d-none');
    }
  }
};