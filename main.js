let contacts = [
  {
    name: "Nguyễn Văn An",
    phone: "0901234567",
    email: "nguyenvanan@email.com",
  },
  {
    name: "Trần Thị Bình",
    phone: "0912345678",
    email: "tranthibinh@email.com",
  },
  {
    name: "Lê Văn Cường", 
    phone: "0923456789", 
    email: "levancuong@email.com" 
  },
  {
    name: "Phạm Thị Dung",
    phone: "0934567890",
    email: "phamthidung@email.com",
  },
  {
    name: "Hoàng Văn Em", 
    phone: "0945678901", 
    email: "hoangvanem@email.com"
  },
];

const form = document.getElementById("contact-form");
const tbody = document.getElementById("contact-tbody");
const nameInput = document.getElementById("contact-name");
const phoneInput = document.getElementById("contact-phone");
const emailInput = document.getElementById("contact-email");

let editingIndex = null;

const validate = (data) => {
  if (data.name.length < 2) {
    return "Họ tên quá ngắn!";
  }
  if (!/^0[35789]\d{8}$/.test(data.phone)) {
    return "Số điện thoại không đúng!";
  }
  if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(data.email)) {
    return "Email không hợp lệ!";
  }
  return null;
};

const renderTable = () => {
  tbody.innerHTML = "";

  contacts.forEach((contact, index) => {
    const row = tbody.insertRow();

    if (editingIndex === index) {
      row.innerHTML = `
        <td>${index + 1}</td>
        <td><input type="text" id="edit-name" value="${contact.name}"></td>
        <td><input type="number" id="edit-phone" value="${contact.phone}"></td>
        <td><input type="email" id="edit-email" value="${contact.email}"></td>
        <td>
          <div class="action-buttons">
            <button class="btn-save">Lưu</button>
            <button class="btn-cancel-inline">Hủy</button>
          </div>
        </td>`;
    } else {
      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${contact.name}</td>
        <td>${contact.phone}</td>
        <td>${contact.email}</td>
        <td>
          <div class="action-buttons">
            <button class="btn-edit" data-index="${index}">Sửa</button>
            <button class="btn-delete" data-index="${index}">Xóa</button>
          </div>
        </td>`;
    }
  });
};

form.onsubmit = (e) => {
  e.preventDefault();
  const data = {
    name: nameInput.value.trim(),
    phone: phoneInput.value.trim(),
    email: emailInput.value.trim(),
  };

  const error = validate(data);
  if (error) {
    return alert(error);
  }

  contacts.push(data);
  form.reset();
  renderTable();
};

tbody.onclick = (e) => {
  const btn = e.target;
  const index = +(btn.dataset.index);

  if (btn.classList.contains("btn-edit")) {
    editingIndex = index;
    renderTable();
  } else if (btn.classList.contains("btn-delete")) {
    if (confirm("Xóa liên hệ này?")) {
      contacts.splice(index, 1);
      editingIndex = null;
      renderTable();
    }
  } else if (btn.classList.contains("btn-cancel-inline")) {
    editingIndex = null;
    renderTable();
  } else if (btn.classList.contains("btn-save")) {
    const updatedData = {
      name: document.getElementById("edit-name").value.trim(),
      phone: document.getElementById("edit-phone").value.trim(),
      email: document.getElementById("edit-email").value.trim(),
    };

    const error = validate(updatedData);
    if (error) {
      return alert(error);
    }

    contacts[editingIndex] = updatedData;
    editingIndex = null;
    renderTable();
  }
};
renderTable();
