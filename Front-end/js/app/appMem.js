function CleanData() {
  document.getElementById("firstName").value = "";
  document.getElementById("lastName").value = "";
  document.getElementById("contactNumber").value = "";
  document.getElementById("address").value = "";
  document.getElementById("email").value = "";
  isUpdating = false;
  currentMemberId = null;

  let btn = document.getElementById("submitMemberBtn");
  btn.textContent = "إضافة عضو";

}




async function loadMembers() {
  try {
    const response = await getMembers();
    const members = response.data;
    const tableBody = document.getElementById("membersTableBody");
    tableBody.innerHTML = "";

    members.forEach((member) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${member.firstName}</td>
        <td>${member.lastName}</td>
        <td>${member.contactNumber}</td>
        <td>${member.address}</td>
        <td>${member.email}</td>
        <td>
        
          <button class="btn btn-primary" onclick="showUpdateMemberModal('${member._id}')">تحديث</button>
          <button class="btn btn-danger" onclick="DeleteMember('${member._id}')">حذف</button>
        </td>
      `;
      tableBody.appendChild(row);
    });

    if (typeof window.showMemberSearchField === 'function') {
      window.showMemberSearchField();
    }
  } catch (error) {
    console.error("Error loading members:", error);
  }
}



let isUpdating = false;
let currentMemberId = null;

document.addEventListener("DOMContentLoaded", loadMembers);

document
  .getElementById("addMemberForm")
  ?.addEventListener("submit", async function (e) {
    e.preventDefault();

    const memberData = {
      firstName: document.getElementById("firstName").value,
      lastName: document.getElementById("lastName").value,
      contactNumber: document.getElementById("contactNumber").value,
      address: document.getElementById("address").value,
      email: document.getElementById("email").value,

    };

    try {
      const response = await getMembers();
      const members = response.data;

      const duplicate = members.find(
        (m) =>
          m.contactNumber === memberData.contactNumber ||
          m.email === memberData.email
      );

      if (duplicate && !isUpdating) {
        alert("هذا العضو مضاف مسبقا!");
        return;
      }

      if (isUpdating) {
        await updateMember(currentMemberId, memberData);
      } else {
        await addMember(memberData);
      }

      CleanData();
      loadMembers();
      $("#modelMembers").modal("hide");
    } catch (error) {
      console.error("Error saving member:", error);
    }
  });



async function showUpdateMemberModal(memberId) {
  try {
    const response = await getMembers();
    const member = response.data.find((m) => m._id === memberId);

    document.getElementById("firstName").value = member.firstName;
    document.getElementById("lastName").value = member.lastName;
    document.getElementById("email").value = member.email;
    document.getElementById("contactNumber").value = member.contactNumber;
    document.getElementById("address").value = member.address;

    isUpdating = true;
    currentMemberId = memberId;

    let btn = document.getElementById("submitMemberBtn");
    btn.textContent = "تحديث العضو";
    btn.style.backgroundColor = "#007bff";

    $("#modelMembers").modal("show");
    document.getElementById("firstName").focus();
  } catch (error) {
    console.error("Error fetching member data:", error);
  }
}




async function DeleteMember(memberId) {
  const confirmation = confirm("هل أنت متأكد أنك تريد حذف هذا العضو؟");

  if (confirmation) {
    try {
      await deleteMember(memberId);
      loadMembers();
    } catch (error) {
      console.error("Error deleting member:", error);
    }
  } else {
    console.log("تم إلغاء عملية الحذف.");
  }
}


CleanData();



document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("membersPage")) {
    loadMembers();
    const memberNav = document.querySelectorAll(".nav-link")[0];
    if (memberNav) {
      memberNav.classList.add("activeN");
    }
  }
});
