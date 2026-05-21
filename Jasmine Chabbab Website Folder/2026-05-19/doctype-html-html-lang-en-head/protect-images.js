const canZoomImages = document.body.matches(".gallery-page, .garments-page");
const zoomModal = canZoomImages ? createZoomModal() : null;

document.querySelectorAll("main img").forEach((image) => {
    if (image.closest(".secure-image-container")) {
        return;
    }

    const container = document.createElement("span");
    container.className = "secure-image-container";

    const overlay = document.createElement("span");
    overlay.className = "invisible-overlay";

    image.classList.add("protected-image");
    image.setAttribute("draggable", "false");

    image.parentNode.insertBefore(container, image);
    container.appendChild(image);
    container.appendChild(overlay);

    if (canZoomImages) {
        container.classList.add("zoomable-image");
        container.setAttribute("role", "button");
        container.setAttribute("tabindex", "0");
        container.setAttribute("aria-label", `Zoom image: ${image.alt || "portfolio image"}`);

        container.addEventListener("click", () => openZoom(image));
        container.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openZoom(image);
            }
        });
    }
});

document.querySelectorAll(".invisible-overlay, .protected-image").forEach((element) => {
    element.addEventListener("contextmenu", (event) => {
        event.preventDefault();
    });

    element.addEventListener("dragstart", (event) => {
        event.preventDefault();
    });
});

function createZoomModal() {
    const modal = document.createElement("div");
    modal.className = "image-zoom-modal";
    modal.setAttribute("aria-hidden", "true");

    modal.innerHTML = `
        <button type="button" class="zoom-close" aria-label="Close image zoom">Close</button>
        <div class="zoom-frame">
            <img src="" alt="" class="zoom-image protected-image" draggable="false">
            <div class="invisible-overlay"></div>
        </div>
    `;

    document.body.appendChild(modal);

    modal.addEventListener("click", (event) => {
        if (event.target === modal || event.target.classList.contains("zoom-close")) {
            closeZoom();
        }
    });

    modal.addEventListener("contextmenu", (event) => {
        event.preventDefault();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeZoom();
        }
    });

    return modal;
}

function openZoom(sourceImage) {
    const zoomImage = zoomModal.querySelector(".zoom-image");
    zoomImage.src = sourceImage.currentSrc || sourceImage.src;
    zoomImage.alt = sourceImage.alt || "Zoomed portfolio image";
    zoomModal.classList.add("is-open");
    zoomModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("zoom-lock");
}

function closeZoom() {
    if (!zoomModal) {
        return;
    }

    zoomModal.classList.remove("is-open");
    zoomModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("zoom-lock");
}
