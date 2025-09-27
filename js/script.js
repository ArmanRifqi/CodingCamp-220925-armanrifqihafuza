document.addEventListener('DOMContentLoaded', function() {

    const form = document.getElementById('messageForm');
    const resultContainer = document.getElementById('resultContainer');
    
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const nameInput = document.getElementById('name').value;
            const emailInput = document.getElementById('email').value;
            const messageInput = document.getElementById('message').value;

            if (nameInput === "" || emailInput === "" || messageInput === "") {
                alert("Semua kolom harus diisi!");
                return;
            }

            document.getElementById('resultName').textContent = `Nama: ${nameInput}`;
            document.getElementById('resultEmail').textContent = `Email: ${emailInput}`;
            document.getElementById('resultMessage').textContent = `Pesan: ${messageInput}`;

            resultContainer.style.display = 'block';

            alert("Formulir berhasil divalidasi dan data ditampilkan!");
        });
    }
});