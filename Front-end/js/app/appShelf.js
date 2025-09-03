function CleanData() {
    document.getElementById("name").value = "";
    document.getElementById('shelfId').value = '';
    let btn = document.getElementById("submitShelfBtn");
    btn.textContent = "إضافة";
    isUpdating = false;
    currentShelfId = null;
}

async function loadShelves() {
    try {
        const response = await getShelves();
        const shelves = response.data;
        const tableBody = document.getElementById("shelvesTableBody");
        tableBody.innerHTML = "";

        shelves.forEach((shelf) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${shelf.name}</td>
                <td class="text-end">
                    <button class="btn btn-primary btn-sm me-1" onclick="showUpdateShelfModal('${shelf._id}')">تحديث</button>
                    <button class="btn btn-danger btn-sm" onclick="DeleteShelf('${shelf._id}')">حذف</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error("Error loading shelves:", error);
        alert("حدث خطأ أثناء تحميل الرفوف.");
    }
}

let isUpdating = false;
let currentShelfId = null;

document
    .getElementById("addShelfForm")
    ?.addEventListener("submit", async function (e) {
        e.preventDefault();

        const shelfData = {
            name: document.getElementById("name").value,

        };

        try {
            if (isUpdating && currentShelfId) {
                await updateShelf(currentShelfId, shelfData);
            } else {
                await addShelf(shelfData);
            }

            CleanData();
            loadShelves();
            $("#modelShelves").modal("hide");
        } catch (error) {
            console.error("Error saving shelf:", error);
            alert("حدث خطأ أثناء حفظ الرف.");
        }
    });

async function showUpdateShelfModal(shelfId) {
    try {

        const response = await getShelves();
        const shelf = response.data.find((s) => s._id === shelfId);

        if (!shelf) {
            console.error("Shelf not found for update:", shelfId);
            alert("لم يتم العثور على الرف المحدد.");
            return;
        }

        document.getElementById("name").value = shelf.name;
        document.getElementById('shelfId').value = shelf._id;

        isUpdating = true;
        currentShelfId = shelfId;

        let btn = document.getElementById("submitShelfBtn");
        btn.textContent = "تحديث الرف";

        $("#modelShelves").modal("show");
        document.getElementById("name").focus();
    } catch (error) {
        console.error("Error fetching shelf data for update:", error);
        alert("حدث خطأ أثناء جلب بيانات الرف للتحديث.");
    }
}

async function DeleteShelf(shelfId) {
    const confirmation = confirm("هل أنت متأكد أنك تريد حذف هذا الرف؟");

    if (confirmation) {
        try {
            await deleteShelf(shelfId);
            loadShelves();
        } catch (error) {
            console.error("Error deleting shelf:", error);
            alert("حدث خطأ أثناء حذف الرف.");
        }
    } else {
        console.log("تم إلغاء عملية الحذف.");
    }
}


document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("shelvesPage")) {
        loadShelves();
        const shelfNav = document.querySelector('.navbar-nav .nav-link[href="shelvesPage.html"]');
        if (shelfNav) {
            document.querySelectorAll('.navbar-nav .nav-link.activeN').forEach(el => el.classList.remove('activeN'));
            shelfNav.classList.add("activeN");
        }

        const modelShelves = document.getElementById('modelShelves');
        if (modelShelves) {
            modelShelves.addEventListener('show.bs.modal', function (event) {
                const button = event.relatedTarget;
                const isAdding = !button || button.getAttribute('data-bs-target') === '#modelShelves';
                if (isAdding && !isUpdating) {
                    CleanData();
                    document.getElementById('modelShelvesLabel').textContent = 'إضافة رف جديد';
                } else {
                    document.getElementById('modelShelvesLabel').textContent = 'تحديث بيانات الرف';
                }
            });
            modelShelves.addEventListener('hidden.bs.modal', function () {
                isUpdating = false;
                currentShelfId = null;
                let btn = document.getElementById("submitShelfBtn");
                btn.textContent = "إضافة";
            });
        }
    }
});