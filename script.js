document.getElementById('contactForm').
addEventListener('submit',async (e)=> {
    e.preventDefault();
    const name =
    document.getElementById('name').value;
    const email =
    document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const statusMessage = document.getElementById('statusMessage');
    statusMessage.textContent = "sending...";
    try {
        const response = await
        fetch('http://localhost:5000/api/contact', {
            method: 'POST',
            headers: {
                'content-Type':
                'application/json'
            },
            body:
            JSON.stringify({ name, email, message})
        });
        const data = await
        response.json();
        if (data.success){
            statusMessage.textContent= "Message successfully saved to MySQL database!";
            statusMessage.style.color ="green";
            document.getElementById('contactform').reset();
        }
        else {
            statusMessage.textContent = "Failed to send message.";
            statusMessage.style.color = "red";
        }
    } catch (error) {
        statusMessage.textContent = "Error connecting to server.";
        statusMessage.style.color = "red";
    }
});