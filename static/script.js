document.addEventListener('DOMContentLoaded', () => {
    const dataInput = document.getElementById('qrData');
    const generateBtn = document.getElementById('generateBtn');
    const qrPlaceholder = document.getElementById('qrPlaceholder');
    const qrResult = document.getElementById('qrResult');
    const qrImage = document.getElementById('qrImage');
    const loadingIndicator = document.getElementById('loadingIndicator');
    const downloadBtn = document.getElementById('downloadBtn');

    let currentImageBlob = null;

    generateBtn.addEventListener('click', async () => {
        const data = dataInput.value.trim();
        
        if (!data) {
            alert('Please enter some text or a URL');
            dataInput.focus();
            return;
        }

        // UI updates
        qrPlaceholder.classList.add('hidden');
        qrResult.classList.add('hidden');
        loadingIndicator.classList.remove('hidden');
        generateBtn.disabled = true;

        try {
            const response = await fetch('/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ data: data })
            });

            if (!response.ok) {
                throw new Error('Failed to generate QR code');
            }

            // Get binary image data
            const blob = await response.blob();
            currentImageBlob = blob;
            
            // Create object URL for the image
            const imageUrl = URL.createObjectURL(blob);
            
            // Display result
            qrImage.src = imageUrl;
            
            // Make sure image is loaded before showing
            qrImage.onload = () => {
                loadingIndicator.classList.add('hidden');
                qrResult.classList.remove('hidden');
                generateBtn.disabled = false;
            };

        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred while generating the QR code.');
            loadingIndicator.classList.add('hidden');
            qrPlaceholder.classList.remove('hidden');
            generateBtn.disabled = false;
        }
    });

    downloadBtn.addEventListener('click', () => {
        if (!currentImageBlob) return;
        
        const url = URL.createObjectURL(currentImageBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'qrcode.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    // Handle Enter key (Cmd+Enter / Ctrl+Enter)
    dataInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            generateBtn.click();
        }
    });
});
