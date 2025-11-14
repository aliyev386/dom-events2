const SMALL_MAX = 599;
    const MIDDLE_MAX = 1024;

    const label = document.getElementById('sizeLabel');

    function updateSizeLabel() {
      const w = window.innerWidth;
      let text, cls;

      if (w <= SMALL_MAX) {
        text = 'small';
        cls = 'small';
      } else if (w <= MIDDLE_MAX) {
        text = 'middle';
        cls = 'middle';
      } else {
        text = 'large';
        cls = 'large';
      }
      if (label.textContent !== text) {
        label.textContent = text;
        label.className = cls;
      }
    }
    window.addEventListener('DOMContentLoaded', updateSizeLabel);
window.addEventListener('resize', updateSizeLabel);
    const input = document.getElementById('imageInput');
    const gallery = document.getElementById('gallery');
    const warning = document.getElementById('limitWarning');
    let images = [];

    input.addEventListener('change', (event) => {
      const files = Array.from(event.target.files);

      if (images.length + files.length > 10) {
        warning.style.display = 'block';
        return;
      } else {
        warning.style.display = 'none';
      }

      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const imgBox = document.createElement('div');
          imgBox.classList.add('image-box');

          const img = document.createElement('img');
          img.src = e.target.result;

          const delBtn = document.createElement('button');
          delBtn.textContent = '✖';
          delBtn.classList.add('delete-btn');
          delBtn.onclick = () => {
            gallery.removeChild(imgBox);
            images = images.filter(i => i !== imgBox);
            warning.style.display = 'none';
          };

          imgBox.appendChild(img);
          imgBox.appendChild(delBtn);
          gallery.appendChild(imgBox);
          images.push(imgBox);
        };
        reader.readAsDataURL(file);
      });
      input.value = '';
    });