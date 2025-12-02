// utils/downloadFile.js (SIMPLE VERSION - for same-origin images)
export const downloadFileFromUrl = (url, filename = "photo.jpg") => {
  fetch(url)
    .then(res => res.blob())
    .then(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    })
    .catch(() => {
      // Ultimate fallback
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
    });
};
