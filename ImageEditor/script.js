// Fetching the html Elements needed for the use of the webpage! 
const imageInput =
    document.getElementById("imageInput");

const dropZone =
    document.querySelector(".drop-zone");

const preview =
    document.getElementById("preview");

const resizedPreview =
    document.getElementById("resizedPreview");

const widthInput =
    document.getElementById("widthInput");

const heightInput =
    document.getElementById("heightInput");

const aspectRatio =
    document.getElementById("aspectRatio");

const formatSelect =
    document.getElementById("formatSelect");

const sizeInput =
    document.getElementById("sizeInput");

const sizeValue =
    document.getElementById("sizeValue");

const imageInfo =
    document.getElementById("imageInfo");

const resizeButton =
    document.getElementById("resizeButton");

const downloadButton =
    document.getElementById("downloadButton");

    // canvas for the image to preview
const canvas =
    document.getElementById("canvas");

    // image variables for uploading and resizing the file.

let uploadedImage =
    new Image();

let originalWidth =
    0;

let originalHeight =
    0;

let originalImageURL =
    null;

let resizedImageURL =
    null;

let originalFileName =
    "image";

    // dropzone box functionality for loading an image by clicking the box or drag and drop!

document.querySelectorAll(".drop-zone__input").forEach((inputElement) => {
    const dropZoneElement = inputElement.closest(".drop-zone");

    dropZoneElement.addEventListener("click", (e) => {
        // prevent inputs click event from triggering another input.click()
        if (e.target !== inputElement){
        inputElement.click();
        }
    });
    // Selected file from clicking inside the box.
    inputElement.addEventListener("change", () => {

        if (inputElement.files.length) {
            updateThumbnail(dropZoneElement, inputElement.files[0]);
            handleFile(inputElement.files[0]);

        }

    });
    // Drag Over Functionality for the DropZone
    dropZoneElement.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropZoneElement.classList.add("drop-zone--over");
    });
    // the event listener that identifies the end of the dragged image.

    ["dragleave", "dragend"].forEach((type) => {
        dropZoneElement.addEventListener(type, () => {
            dropZoneElement.classList.remove("drop-zone--over");
        });
    });
    // Drop the image
    dropZoneElement.addEventListener("drop", (e) => {
        e.preventDefault();

        if (e.dataTransfer.files.length) {
            //inputElement.dispatchEvent(new Event("change"));
            const file = e.dataTransfer.files[0];

            //only images!

            if (!file.type.startsWith("image/")) {
                alert("Please select an image file!");

                dropZoneElement.classList.remove("drop-zone--over");

                return;
            }

            // Using the rest of the app for the input file functionality.
            // inputElement.files = e.dataTransfer.files;
            //inputElement.dispatchEvent(
            //    new Event("change", { bubbles: true })

            imageInput.files = e.dataTransfer.files;
            // processing the image
            handleFile(file);
        }

        dropZoneElement.classList.remove("drop-zone--over");
    });
});

// updating the thumbnail
function updateThumbnail(dropZoneElement, file) {
    let thumbnailElement = dropZoneElement.querySelector(".drop-zone__thumb");

    // remove the prompt
    const promptElement = dropZoneElement.querySelector(".drop-zone__prompt")
    if (promptElement) {
        promptElement.remove();
    }
    //if (dropZoneElement.querySelector(".drop-zone__prompt")) {
    //    dropZoneElement.querySelector(".drop-zone__prompt").remove();
    

    // create the thumbnail if it does not exist.
    if (!thumbnailElement) {
        thumbnailElement = document.createElement("div");
        thumbnailElement.classList.add("drop-zone__thumb");
        dropZoneElement.appendChild(thumbnailElement);
    }

    thumbnailElement.dataset.label = file.name;

    // Display the thumbnail image
    if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (e) => {
            thumbnailElement.style.backgroundImage = `url(${e.target.result})`;
        };
        reader.readAsDataURL(file);
    }
    else {
        thumbnailElement.style.backgroundImage = "none";
    }
}

// loading the uploaded file into the preview and the working image object.
function handleFile(file) {
    // validating that the file is actually an image!
    if (!file.type.startsWith("image/")) {
        alert("Please select an image file!");
        return;
    }
    // strips the extension to the filename so the new downloaded/resized
    // image can be renamed.
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
    originalFileName = file.name.replace(/\.[^/.]+$/, "") || "image";
    // reads the file as data when the image is uploaded.
    const reader = new FileReader();
    reader.onload = (e) => {
        originalImageURL = e.target.result;
        // reads the image
        uploadedImage.onload = () => {
            originalWidth = uploadedImage.naturalWidth;
            originalHeight = uploadedImage.naturalHeight;

            widthInput.value = originalWidth;
            heightInput.value = originalHeight;
            sizeInput.value = 100;
            sizeValue.textContent = "100%";

            // preview.src = originalImageURL;
            // preview.style.display = "block";

            resizedPreview.style.display = "none";
            resizedImageURL = null;
            downloadButton.disabled = true;

            imageInfo.textContent =
                `${file.name} — ${originalWidth}×${originalHeight}px — ${(file.size / 1024).toFixed(1)} KB`;
        };
        uploadedImage.src = originalImageURL;
    };
    reader.readAsDataURL(file);
}

// keeping width/height in sync. The ratio stays the same to keep the image
// to the original dimensions when the resized image is ready to download.
// the image stays original.
widthInput.addEventListener("input", () => {
    if (aspectRatio.checked && originalWidth && originalHeight) {
        heightInput.value = Math.round((widthInput.value / originalWidth) * originalHeight);
    }
});
// the height of the image
heightInput.addEventListener("input", () => {
    if (aspectRatio.checked && originalWidth && originalHeight) {
        widthInput.value = Math.round((heightInput.value / originalHeight) * originalWidth);
    }
});

// scaling width/height by a percentage of the original image size.
// keeping the width/height in sync.
// keeping the image original even if it is resized when downloaded.
sizeInput.addEventListener("input", () => {
    sizeValue.textContent = `${sizeInput.value}%`;
// the width of the image
    if (originalWidth && originalHeight) {
        widthInput.value = Math.round(originalWidth * (sizeInput.value / 100));
        heightInput.value = Math.round(originalHeight * (sizeInput.value / 100));
    }
});

// drawing the resized image onto the canvas and generating the preview.
// this way the user can view the image before downloading. if this were
// an image being used for web development, the user can be specific to what
// is needed for their application.
resizeButton.addEventListener("click", () => {
    if (!originalImageURL) {
        alert("Please select an image first!");
        return;
    }

    const width = parseInt(widthInput.value, 10);
    const height = parseInt(heightInput.value, 10);
    // the user has to have a valid width and height!
    if (!width || !height) {
        alert("Please enter a valid width and height!");
        return;
    }

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(uploadedImage, 0, 0, width, height);

    const format = formatSelect.value;
    resizedImageURL = canvas.toDataURL(format, 0.92);

    resizedPreview.src = resizedImageURL;
    resizedPreview.style.display = "block";

    downloadButton.disabled = false;
});

// this is the button that lets the user download the reformatted image.
downloadButton.addEventListener("click", () => {
    if (!resizedImageURL) {
        return;
    }

    const extension = formatSelect.value.split("/")[1];
    const link = document.createElement("a");
    link.href = resizedImageURL;
    link.download = `${originalFileName}-resized.${extension}`;
    link.click();
});