// تنظيف الحقول
function CleanData() {
    document.getElementById('memberName').value = '';
    document.getElementById('bookName').value = '';
    document.getElementById('shelf').value = '';
    document.getElementById('collectionName').value = '';
    document.getElementById('borrowingId').value = '';

    let btn = document.getElementById("submitBorrowingBtn");
    btn.textContent = "إضافة";
    isUpdating = false;
    currentBorrowingId = null;
}

// تحميل الاستعارات
async function loadBorrowings() {
    try {
        const response = await getBorrowings();
        const borrowings = response.data;
        const tableBody = document.getElementById('borrowingsTableBody');
        tableBody.innerHTML = '';

        borrowings.forEach(borrowing => {
            const row = document.createElement('tr');
            const formattedDate = borrowing.requestDate ? new Date(borrowing.requestDate).toLocaleDateString('ar-EG') : 'غير محدد';
            row.innerHTML = `
                <td>${borrowing.memberName}</td>
                <td>${borrowing.bookName}</td>
                <td>${borrowing.shelf}</td>
                <td>${borrowing.collectionName}</td>
                <td>${formattedDate}</td>
                <td class="text-end">
                    <button class="btn btn-primary btn-sm me-1" onclick="showUpdateBorrowingModal('${borrowing._id}')">تحديث</button>
                    <button class="btn btn-danger btn-sm" onclick="DeleteBorrowing('${borrowing._id}')">حذف</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error("Error loading borrowings:", error);
        alert("حدث خطأ أثناء تحميل بيانات الاستعارات.");
    }
}

// إضافة أو تحديث استعارة
let isUpdating = false;
let currentBorrowingId = null;

document.getElementById('addBorrowingForm')?.addEventListener('submit', async function (e) {
    e.preventDefault();

    const borrowingData = {
        memberName: document.getElementById('memberName').value,
        bookName: document.getElementById('bookName').value,
        shelf: document.getElementById('shelf').value,
        collectionName: document.getElementById('collectionName').value
    };

    try {
        if (isUpdating && currentBorrowingId) {
            await updateBorrowing(currentBorrowingId, borrowingData);
        } else {
            await addBorrowing(borrowingData);
        }

        CleanData();
        loadBorrowings();
        $('#modelBorrowings').modal('hide');
    } catch (error) {
        console.error("Error saving borrowing:", error);
        alert("حدث خطأ أثناء حفظ بيانات الاستعارة.");
    }
});

// إظهار نموذج التحديث
async function showUpdateBorrowingModal(borrowingId) {
    try {
        const response = await getBorrowings();
        const borrowing = response.data.find(b => b._id === borrowingId);

        if (!borrowing) {
            console.error("Borrowing not found for update:", borrowingId);
            alert("لم يتم العثور على الاستعارة المحددة.");
            return;
        }

        document.getElementById('memberName').value = borrowing.memberName;
        document.getElementById('bookName').value = borrowing.bookName;
        document.getElementById('shelf').value = borrowing.shelf;
        document.getElementById('collectionName').value = borrowing.collectionName;
        document.getElementById('borrowingId').value = borrowing._id;

        isUpdating = true;
        currentBorrowingId = borrowingId;

        let btn = document.getElementById("submitBorrowingBtn");
        btn.textContent = "تحديث الاستعارة";

        $('#modelBorrowings').modal('show');
        document.getElementById('memberName').focus();
    } catch (error) {
        console.error("Error fetching borrowing data for update:", error);
        alert("حدث خطأ أثناء جلب بيانات الاستعارة للتحديث.");
    }
}

// حذف استعارة
async function DeleteBorrowing(borrowingId) {
    const confirmation = confirm("هل أنت متأكد أنك تريد حذف هذه الاستعارة؟");

    if (confirmation) {
        try {
            await deleteBorrowing(borrowingId);
            loadBorrowings();
        } catch (error) {
            console.error("Error deleting borrowing:", error);
            alert("حدث خطأ أثناء حذف الاستعارة.");
        }
    } else {
        console.log("تم إلغاء عملية الحذف.");
    }
}


// تحميل عند فتح الصفحة
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById('borrowingsPage')) {
        loadBorrowings();
        const borrowingsNav = document.querySelector('.navbar-nav .nav-link[href="borrowingsPage.html"]');
        if (borrowingsNav) {
            document.querySelectorAll('.navbar-nav .nav-link.activeN').forEach(el => el.classList.remove('activeN'));
            borrowingsNav.classList.add('activeN');
        }

        const modelBorrowings = document.getElementById('modelBorrowings');
        if (modelBorrowings) {
            modelBorrowings.addEventListener('show.bs.modal', function (event) {
                const button = event.relatedTarget;
                const isAdding = !button || button.getAttribute('data-bs-target') === '#modelBorrowings';
                if (isAdding && !isUpdating) {
                    CleanData();
                    document.getElementById('modelBorrowingsLabel').textContent = 'إضافة استعارة جديدة';
                } else {
                    document.getElementById('modelBorrowingsLabel').textContent = 'تحديث بيانات الاستعارة';
                }
            });
            modelBorrowings.addEventListener('hidden.bs.modal', function () {
                isUpdating = false;
                currentBorrowingId = null;
                let btn = document.getElementById("submitBorrowingBtn");
                btn.textContent = "إضافة";
            });
        }
    }
});
