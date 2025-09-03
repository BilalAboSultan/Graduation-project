// تنظيف الحقول
function CleanData() {
    document.getElementById('name').value = '';
    document.getElementById('bio').value = '';
    document.getElementById('authorId').value = '';

    let btn = document.getElementById("submitAuthorBtn");
    btn.textContent = "إضافة";
    isUpdating = false;
    currentAuthorId = null;
}

// تحميل المؤلفين
async function loadAuthors() {
    try {
        const response = await getAuthors();
        const authors = response.data;
        const tableBody = document.getElementById('authorsTableBody');
        tableBody.innerHTML = '';

        authors.forEach(author => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${author.name}</td>
                <td>${author.bio}</td>
       
                <td class="text-end">
                  <div class="d-inline-flex gap-2">
                      <button type="button" class="btn btn-primary btn-sm"
                              onclick="showUpdateAuthorModal('${author._id}')">تحديث</button>
                      <button type="button" class="btn btn-danger btn-sm"
                            onclick="DeleteAuthor('${author._id}')">حذف</button>
                     </div>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error("Error loading authors:", error);
        alert("حدث خطأ أثناء تحميل بيانات المؤلفين.");
    }
}

// إضافة أو تحديث مؤلف
let isUpdating = false;
let currentAuthorId = null;

document.getElementById('addAuthorForm')?.addEventListener('submit', async function (e) {
    e.preventDefault();


    const authorData = {
        name: document.getElementById('name').value,
        bio: document.getElementById('bio').value
    };

    try {
        if (isUpdating && currentAuthorId) {
            await updateAuthor(currentAuthorId, authorData);
        } else {
            await addAuthor(authorData);
        }

        CleanData();
        loadAuthors();
        $('#modelAuthors').modal('hide');
    } catch (error) {
        console.error("Error saving author:", error);
        alert("حدث خطأ أثناء حفظ بيانات المؤلف.");
    }
});

// إظهار نموذج التحديث
async function showUpdateAuthorModal(authorId) {
    try {
        const response = await getAuthors();
        const author = response.data.find(a => a._id === authorId);

        if (!author) {
            console.error("Author not found for update:", authorId);
            alert("لم يتم العثور على المؤلف المحدد.");
            return;
        }

        document.getElementById('name').value = author.name;
        document.getElementById('bio').value = author.bio;
        document.getElementById('authorId').value = author._id;

        isUpdating = true;
        currentAuthorId = authorId;

        let btn = document.getElementById("submitAuthorBtn");
        btn.textContent = "تحديث المؤلف";

        $('#modelAuthors').modal('show');
        document.getElementById('name').focus();
    } catch (error) {
        console.error("Error fetching author data for update:", error);
        alert("حدث خطأ أثناء جلب بيانات المؤلف للتحديث.");
    }
}

// حذف مؤلف
async function DeleteAuthor(authorId) {
    const confirmation = confirm("هل أنت متأكد أنك تريد حذف هذا المؤلف؟");

    if (confirmation) {
        try {
            await deleteAuthor(authorId);
            loadAuthors();
        } catch (error) {
            console.error("Error deleting author:", error);
        }
    } else {
        console.log("تم إلغاء عملية الحذف.");
    }
}



// تحميل عند فتح الصفحة
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById('authorsPage')) {
        loadAuthors();
        const authorsNav = document.querySelector('.navbar-nav .nav-link[href="authorsPage.html"]');
        if (authorsNav) {
            document.querySelectorAll('.navbar-nav .nav-link.activeN').forEach(el => el.classList.remove('activeN'));
            authorsNav.classList.add('activeN');
        }

        const modelAuthors = document.getElementById('modelAuthors');
        if (modelAuthors) {
            modelAuthors.addEventListener('show.bs.modal', function (event) {
                const button = event.relatedTarget;
                const isAdding = !button || button.getAttribute('data-bs-target') === '#modelAuthors';
                if (isAdding && !isUpdating) {
                    CleanData();
                    document.getElementById('modelAuthorsLabel').textContent = 'إضافة مؤلف جديد';
                } else {
                    document.getElementById('modelAuthorsLabel').textContent = 'تحديث بيانات المؤلف';
                }
            });
            modelAuthors.addEventListener('hidden.bs.modal', function () {
                isUpdating = false;
                currentAuthorId = null;
                let btn = document.getElementById("submitAuthorBtn");
                btn.textContent = "إضافة";
            });
        }
    }
});
