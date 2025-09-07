document.getElementById('upload-form').addEventListener('submit', async function (e) {
    e.preventDefault();
  
    const fileInput = document.getElementById('image-upload');
    const resultBox = document.getElementById('result-box');
  
    if (!fileInput.files.length) {
      resultBox.textContent = "Please upload an image first.";
      return;
    }
  
    const formData = new FormData();
    formData.append('file', fileInput.files[0]);
  
    resultBox.textContent = "Analyzing...";
  
    try {
      const response = await fetch('/predict', {
        method: 'POST',
        body: formData,
      });
  
      if (!response.ok) throw new Error("Failed to get prediction.");
  
      const result = await response.json();
      resultBox.textContent = `Prediction: ${result.label || "Unknown Disease"}`;
    } catch (error) {
      resultBox.textContent = "Error analyzing image.";
      console.error(error);
    }
  });
  