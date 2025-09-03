
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchMemberInput");
  const tableBody = document.getElementById("membersTableBody");

  const filterMembersByName = () => {
    const filterValue = searchInput.value.trim().toLowerCase();
    const rows = tableBody.querySelectorAll("tr");

    rows.forEach((row) => {
      const nameCell = row.children[0]?.textContent.trim().toLowerCase();
      row.style.display = nameCell.includes(filterValue) ? "" : "none";
    });
  };

  if (searchInput) {
    searchInput.addEventListener("input", filterMembersByName);
  }
});



window.showMemberSearchField = () => {
  const searchContainer = document.getElementById("searchMemberContainer");
  const tableBody = document.getElementById("membersTableBody");

  if (searchContainer && tableBody) {
    if (tableBody.children.length > 0) {
      searchContainer.classList.remove('d-none');

    } else {
      searchContainer.classList.add('d-none');
    }
  }
};
