
async function fetchStats() {
    try {
        const [membersResponse, booksResponse, borrowingsResponse, authorsResponse] = await Promise.all([
            getMembers(),
            getBooks(),
            getBorrowings(),
            getAuthors()

        ]);


        const membersCount = membersResponse.data?.length || 0;
        const booksCount = booksResponse.data?.length || 0;
        const borrowingsCount = borrowingsResponse.data?.length || 0;
        const authorsCount = authorsResponse.data?.length || 0;

        document.getElementById('membersCount').textContent = membersCount;
        document.getElementById('booksCount').textContent = booksCount;
        document.getElementById('borrowingsCount').textContent = borrowingsCount;
        document.getElementById('authorsCount').textContent = authorsCount;

    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        document.getElementById('statsContainer').innerHTML =
            '<div class="col-12"><p class="text-danger text-center">حدث خطأ أثناء تحميل الإحصائيات.</p></div>';
    }
}

document.addEventListener('DOMContentLoaded', fetchStats); 