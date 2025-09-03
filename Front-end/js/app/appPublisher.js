function CleanData() {
  document.getElementById('name').value = '';
  document.getElementById('address').value = '';
  document.getElementById('email').value = '';
  document.getElementById('contactNumber').value = '';
  document.getElementById('publisherId').value = '';
  let btn = document.getElementById("submitPublisherBtn");
  btn.textContent = "إضافة";
  isUpdating = false;
  currentPublisherId = null;
}

let isUpdating = false;
let currentPublisherId = null;

async function loadPublishers() {
  try {
    const response = await getPublishers();
    const publishers = response.data;
    const tableBody = document.getElementById("publishersTableBody");
    tableBody.innerHTML = "";

    publishers.forEach((publisher) => {
      const row = document.createElement("tr");
      row.innerHTML = `
          <td>${publisher.name}</td>
          <td>${publisher.address}</td>
          <td>${publisher.email}</td>
          <td>${publisher.contactNumber}</td>
          <td class="text-end">
            <button class="btn btn-primary btn-sm me-1" onclick="showUpdatePublisherModal('${publisher._id}')">تحديث</button>
            <button class="btn btn-danger btn-sm" onclick="DeletePublisher('${publisher._id}')">حذف</button>
          </td>
      `;
      tableBody.appendChild(row);
    });
  } catch (error) {
    console.error("Error loading publishers:", error);
    alert("حدث خطأ أثناء تحميل بيانات الناشرين.");
  }
}

document
  .getElementById("addPublisherForm")
  ?.addEventListener("submit", async function (e) {
    e.preventDefault();

    const publisherData = {
      name: document.getElementById('name').value,
      address: document.getElementById('address').value,
      email: document.getElementById('email').value,
      contactNumber: document.getElementById('contactNumber').value
    };

    if (
      !publisherData.name ||
      !publisherData.address ||
      !publisherData.email ||
      !publisherData.contactNumber
    ) {
      alert("يرجى ملء جميع الحقول المطلوبة.");
      return;
    }

    console.log(publisherData);

    try {
      if (isUpdating && currentPublisherId) {
        await updatePublisher(currentPublisherId, publisherData);
      } else {
        await addPublisher(publisherData);
      }

      CleanData();
      loadPublishers();
      $("#modelPublishers").modal("hide");
    } catch (error) {
      console.error("Error saving publisher:", error);
      alert("حدث خطأ أثناء حفظ بيانات الناشر.");
    }
  });

async function showUpdatePublisherModal(publisherId) {
  try {
    const response = await getPublishers();
    const publisher = response.data.find((p) => p._id === publisherId);

    if (publisher) {
      document.getElementById("name").value = publisher.name;
      document.getElementById("address").value = publisher.address;
      document.getElementById("email").value = publisher.email;
      document.getElementById("contactNumber").value = publisher.contactNumber;
      document.getElementById("publisherId").value = publisher._id;

      isUpdating = true;
      currentPublisherId = publisherId;

      let btn = document.getElementById("submitPublisherBtn");
      btn.textContent = "تحديث الناشر";
      btn.style.backgroundColor = "#007bff";

      $("#modelPublishers").modal("show");
      document.getElementById("name").focus();
    }
  } catch (error) {
    console.error("Error fetching publisher data for update:", error);
    alert("حدث خطأ أثناء جلب بيانات الناشر للتحديث.");
  }
}

async function DeletePublisher(publisherId) {
  const confirmation = confirm("هل أنت متأكد أنك تريد حذف هذا الناشر؟");

  if (confirmation) {
    try {
      await deletePublisher(publisherId);
      loadPublishers();
    } catch (error) {
      console.error("Error deleting publisher:", error);
      alert("حدث خطأ أثناء حذف الناشر.");
    }
  } else {
    console.log("تم إلغاء عملية الحذف.");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("publishersPage")) {
    loadPublishers();
    const publisherNav = document.querySelectorAll(".nav-link")[5];
    if (publisherNav) {
      publisherNav.classList.add("activeN");
    }

    const modelPublishers = document.getElementById('modelPublishers');
    if (modelPublishers) {
      modelPublishers.addEventListener('show.bs.modal', function (event) {
        const button = event.relatedTarget;
        const isAdding = !button || button.getAttribute('data-bs-target') === '#modelPublishers';
        if (isAdding && !isUpdating) {
          CleanData();
          document.getElementById('modelPublishersLabel').textContent = 'إضافة ناشر جديد';
        } else {
          document.getElementById('modelPublishersLabel').textContent = 'تحديث بيانات الناشر';
        }
      });

      modelPublishers.addEventListener('hidden.bs.modal', function () {
        isUpdating = false;
        currentPublisherId = null;
        let btn = document.getElementById("submitPublisherBtn");
        btn.textContent = "إضافة";
      });
    }
  }
});
