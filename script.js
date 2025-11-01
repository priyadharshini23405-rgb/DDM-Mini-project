let contacts = [];

// Load contacts from server
window.onload = async () => {
    const res = await fetch('http://localhost:3000/contacts');
    contacts = await res.json();
    displayContacts();
};

function displayContacts() {
    const tbody = document.querySelector("#contactsTable tbody");
    tbody.innerHTML = "";
    contacts.forEach((contact, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${contact.name}</td>
                <td>${contact.phone}</td>
                <td>${contact.email}</td>
                <td>
                    <button onclick="deleteContact(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

async function addContact() {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;

    if(name && phone && email) {
        const newContact = { name, phone, email };
        await fetch('http://localhost:3000/contacts', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(newContact)
        });

        contacts.push(newContact);
        displayContacts();

        document.getElementById("name").value = "";
        document.getElementById("phone").value = "";
        document.getElementById("email").value = "";
    } else {
        alert("All fields are required");
    }
}

async function deleteContact(index) {
    const contact = contacts[index];
    await fetch(`http://localhost:3000/contacts/${index}`, { method: 'DELETE' });
    contacts.splice(index, 1);
    displayContacts();
}

function searchContact() {
    const term = document.getElementById("search").value.toLowerCase();
    const filtered = contacts.filter(c => c.name.toLowerCase().includes(term));
    const tbody = document.querySelector("#contactsTable tbody");
    tbody.innerHTML = "";
    filtered.forEach((contact, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${contact.name}</td>
                <td>${contact.phone}</td>
                <td>${contact.email}</td>
                <td>
                    <button onclick="deleteContact(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}
