const form = document.getElementById('tracker-form');
const list = document.getElementById('tracker-list');

// Load saved items from the browser
let items = JSON.parse(localStorage.getItem('academicItems')) || [];

function saveAndRender() {
    localStorage.setItem('academicItems', JSON.stringify(items));
    list.innerHTML = '';

    items.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.course}</td>
            <td>${item.assignment}</td>
            <td>${item.dueDate}</td>
            <td>${item.grade ? item.grade + '%' : 'Pending'}</td>
            <td><button class="delete-btn" onclick="deleteItem(${index})">Delete</button></td>
        `;
        list.appendChild(row);
    });
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const newItem = {
        course: document.getElementById('course').value,
        assignment: document.getElementById('assignment').value,
        dueDate: document.getElementById('due-date').value,
        grade: document.getElementById('grade').value
    };

    items.push(newItem);
    form.reset();
    saveAndRender();
});

function deleteItem(index) {
    items.splice(index, 1);
    saveAndRender();
}

// Show items when the page first loads
saveAndRender();
