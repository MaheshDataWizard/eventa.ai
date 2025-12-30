export const downloadFileFromUrl = (url, filename = "photo.jpg") => {
  fetch(url)
    .then((res) => res.blob())
    .then((blob) => {
      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objectUrl;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(objectUrl);
    })
    .catch(() => {
      // Ultimate fallback
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
    });
};
