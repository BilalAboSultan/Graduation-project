// تنظيف الحقول
function CleanData() {
    document.getElementById("name").value = "";
    document.getElementById('categoryId').value = '';

    let btn = document.getElementById("submitCategoryBtn");
    btn.textContent = "إضافة";
    isUpdating = false;
    currentCategoryId = null;
}

// تحميل الفئات
async function loadCategories() {
    try {
        const response = await getCategories();
        const categories = response.data;
        const tableBody = document.getElementById("categoriesTableBody");
        tableBody.innerHTML = "";

        categories.forEach((category) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${category.name}</td>
                <td class="text-end">
                    <button class="btn btn-primary btn-sm me-1" onclick="showUpdateCategoryModal('${category._id}')">تحديث</button>
                    <button class="btn btn-danger btn-sm" onclick="DeleteCategory('${category._id}')">حذف</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error("Error loading categories:", error);
        alert("حدث خطأ أثناء تحميل الفئات.");
    }
}

// إضافة أو تحديث فئة
let isUpdating = false;
let currentCategoryId = null;

document
    .getElementById("addCategoryForm")
    ?.addEventListener("submit", async function (e) {
        e.preventDefault();

        const categoryData = {
            name: document.getElementById("name").value,
        };

        try {
            if (isUpdating && currentCategoryId) {
                await updateCategory(currentCategoryId, categoryData);
            } else {
                await addCategory(categoryData);
            }

            CleanData();
            loadCategories();
            $("#modelCategories").modal("hide");
        } catch (error) {
            console.error("Error saving category:", error);
            alert("حدث خطأ أثناء حفظ الفئة.");
        }
    });

// إظهار نموذج التحديث
async function showUpdateCategoryModal(categoryId) {
    try {
        const response = await getCategories();
        const category = response.data.find((c) => c._id === categoryId);

        if (!category) {
            console.error("Category not found for update:", categoryId);
            alert("لم يتم العثور على الفئة المحددة.");
            return;
        }

        document.getElementById("name").value = category.name;
        document.getElementById('categoryId').value = category._id;
        isUpdating = true;
        currentCategoryId = categoryId;

        let btn = document.getElementById("submitCategoryBtn");
        btn.textContent = "تحديث الفئة";

        $("#modelCategories").modal("show");
        document.getElementById("name").focus();
    } catch (error) {
        console.error("Error fetching category data for update:", error);
        alert("حدث خطأ أثناء جلب بيانات الفئة للتحديث.");
    }
}

// حذف فئة
async function DeleteCategory(categoryId) {
    const confirmation = confirm("هل أنت متأكد أنك تريد حذف هذه الفئة؟");

    if (confirmation) {
        try {
            await deleteCategory(categoryId);
            loadCategories();
        } catch (error) {
            console.error("Error deleting category:", error);
            alert("حدث خطأ أثناء حذف الفئة.");
        }
    } else {
        console.log("تم إلغاء عملية الحذف.");
    }
}


// تحميل عند فتح الصفحة
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("categoriesPage")) {
        loadCategories();
        const categoryNav = document.querySelector('.navbar-nav .nav-link[href="categoriesPage.html"]');
        if (categoryNav) {
            document.querySelectorAll('.navbar-nav .nav-link.activeN').forEach(el => el.classList.remove('activeN'));
            categoryNav.classList.add("activeN");
        }

        const modelCategories = document.getElementById('modelCategories');
        if (modelCategories) {
            modelCategories.addEventListener('show.bs.modal', function (event) {
                const button = event.relatedTarget;
                const isAdding = !button || button.getAttribute('data-bs-target') === '#modelCategories';
                if (isAdding && !isUpdating) {
                    CleanData();
                    document.getElementById('modelCategoriesLabel').textContent = 'إضافة فئة جديدة';
                } else {
                    document.getElementById('modelCategoriesLabel').textContent = 'تحديث بيانات الفئة';
                }
            });
            modelCategories.addEventListener('hidden.bs.modal', function () {
                isUpdating = false;
                currentCategoryId = null;
                let btn = document.getElementById("submitCategoryBtn");
                btn.textContent = "إضافة";
            });
        }
    }
});