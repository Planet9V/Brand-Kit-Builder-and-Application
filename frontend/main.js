fetch('http://localhost:8080')
    .then(response => response.text())
    .then(data => {
        document.getElementById('message').textContent = data;
    })
    .catch(error => {
        console.error('Error fetching data from backend:', error);
        document.getElementById('message').textContent = 'Error loading message from backend.';
    });
