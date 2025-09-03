// تنظيف الحقول
function CleanData() {
    document.getElementById('title').value = '';
    document.getElementById('isbn').value = '';
    document.getElementById('author').value = '';
    document.getElementById('category').value = '';
    document.getElementById('publisher').value = '';
    document.getElementById('year').value = '';

    let btn = document.getElementById("submitBookBtn");
    btn.textContent = "إضافة";
    isUpdating = false;
    currentBookId = null;
}
 

// تحميل الكتب من API
async function loadBooks() {
    try {
        const response = await getBooks();
        const books = response.data;
        const tableBody = document.getElementById('booksTableBody');
        tableBody.innerHTML = '';

        books.forEach(book => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${book.title}</td>
                <td>${book.isbn}</td>
                <td>${book.author}</td>
                <td>${book.category}</td>
                <td>${book.publisher}</td>
                <td>${book.year}</td>
                <td class="text-end">
                  <div class="d-inline-flex gap-2">
                      <button type="button" class="btn btn-primary btn-sm"
                              onclick="showUpdateBookModal('${book._id}')">
                                               تحديث
                                                 </button>
                      <button type="button" class="btn btn-danger btn-sm"
                            onclick="DeleteBook('${book._id}')">
                                           حذف
                                               </button>
                     </div>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error("Error loading books:", error);
    }
    
    // إظهار زر البحث بعد تحميل الكتب
    if (typeof window.showBookSearchField === 'function') {
        window.showBookSearchField();
    }
}

// إضافة أو تحديث كتاب
let isUpdating = false;
let currentBookId = null;

document.getElementById('addBookForm')?.addEventListener('submit', async function (e) {
    e.preventDefault();

    const bookData = {
        title: document.getElementById('title').value,
        isbn: document.getElementById('isbn').value,
        author: document.getElementById('author').value,
        category: document.getElementById('category').value,
        publisher: document.getElementById('publisher').value,
        year: document.getElementById('year').value,
    };

    try {
        if (isUpdating && currentBookId) {
            await updateBook(currentBookId, bookData);
        } else {
            await addBook(bookData);
        }

        CleanData();
        loadBooks();
        $('#modelBooks').modal('hide');
    } catch (error) {
        console.error("Error saving book:", error);
        alert("حدث خطأ أثناء حفظ الكتاب.");
    }
});

// إظهار نموذج التحديث مع بيانات الكتاب
async function showUpdateBookModal(bookId) {
    try {
        const response = await getBooks();
        const book = response.data.find(b => b._id === bookId);

        if (!book) {
            console.error("Book not found for update:", bookId);
            alert("لم يتم العثور على الكتاب المحدد.");
            return;
        }

        document.getElementById('title').value = book.title;
        document.getElementById('isbn').value = book.isbn;
        document.getElementById('author').value = book.author;
        document.getElementById('category').value = book.category;
        document.getElementById('publisher').value = book.publisher;
        document.getElementById('year').value = book.year;
        document.getElementById('bookId').value = book._id;

        isUpdating = true;
        currentBookId = bookId;

        let btn = document.getElementById("submitBookBtn");
        btn.textContent = "تحديث الكتاب";

        $('#modelBooks').modal('show');
        document.getElementById('title').focus();
    } catch (error) {
        console.error("Error fetching book data for update:", error);
        alert("حدث خطأ أثناء جلب بيانات الكتاب للتحديث.");
    }
}

// حذف كتاب
async function DeleteBook(bookId) {
  const confirmation = confirm("هل أنت متأكد أنك تريد حذف هذا الكتاب؟");

  if (confirmation) {
    try {
      await deleteBook(bookId);
      loadBooks();
    } catch (error) {
      console.error("Error deleting book:", error);
      alert("حدث خطأ أثناء حذف الكتاب.");
    }
  } else {
    console.log("تم إلغاء عملية الحذف.");
  }
}

CleanData();


 

// تنفيذ دالة التحميل عند فتح صفحة الكتب
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById('booksPage')) {
        loadBooks();
        const booksNav = document.querySelector('.navbar-nav .nav-link[href="booksPage.html"]');
        if (booksNav) {
            document.querySelectorAll('.navbar-nav .nav-link.activeN').forEach(el => el.classList.remove('activeN'));
            booksNav.classList.add('activeN');
        }

        const modelBooks = document.getElementById('modelBooks');
        if (modelBooks) {
            modelBooks.addEventListener('show.bs.modal', function (event) {
                const button = event.relatedTarget;
                const isAdding = !button || button.getAttribute('data-bs-target') === '#modelBooks';
                if (isAdding && !isUpdating) {
                    CleanData();
                    document.getElementById('modelBooksLabel').textContent = 'إضافة كتاب جديد';
                } else {
                     document.getElementById('modelBooksLabel').textContent = 'تحديث بيانات الكتاب';
                }
            });
            
            modelBooks.addEventListener('hidden.bs.modal', function () {
                 isUpdating = false;
                 currentBookId = null;
                  let btn = document.getElementById("submitBookBtn");
                  btn.textContent = "إضافة";
             });
        }
    }
});