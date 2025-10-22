document.getElementById('rsvpForm').addEventListener('submit', async function(event) {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);

    try {
        const response = await fetch('/submit', {
            method: 'POST',
            body: formData,
        });

        if (response.ok) {
            document.getElementById('rsvpForm').classList.add('hidden');
            document.getElementById('confirmation').classList.remove('hidden');
        } else {
            alert('There was an error submitting your RSVP. Please try again.');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('There was an error submitting your RSVP. Please try again.');
    }
});
