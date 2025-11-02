// Resume Download Functionality
const downloadBtn = document.querySelector('.download-btn');

downloadBtn.addEventListener('click', function(e) {
    // Optional: Add download tracking or confirmation
    console.log('Resume download initiated');
    
    // You can also add a small delay and show a success message
    setTimeout(() => {
        // This will create a temporary success message
        const successMsg = document.createElement('div');
        successMsg.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            font-family: 'Montserrat', sans-serif;
            font-weight: 600;
        `;
        successMsg.innerHTML = '<i class="fas fa-check-circle"></i> Resume downloaded successfully!';
        document.body.appendChild(successMsg);
        
        // Remove the message after 3 seconds
        setTimeout(() => {
            document.body.removeChild(successMsg);
        }, 3000);
    }, 1000);
});

// Check if PDF exists (optional feature)
function checkPDFExists() {
    fetch('assets/Pranit_Patil_Resume.pdf')
        .then(response => {
            if (response.status === 200) {
                console.log('PDF file found and ready for download');
            } else {
                console.log('PDF file not found');
                // You could show a message to the user
            }
        })
        .catch(error => {
            console.log('Error checking PDF:', error);
        });
}

// Check when page loads
window.addEventListener('load', checkPDFExists);