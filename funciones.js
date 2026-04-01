    // ========== IMÁGENES Y CONFIGURACIÓN DE GALERÍA ==========
   let normalImages = [
    // Imágenes 1-37 (igual que antes)
    "1.jpeg",   // arreglando telefono.jpeg
    "2.jpeg",   // arreglando telefono2.jpeg
    "3.jpeg",   // arrunchis.jpeg
    "4.jpeg",   // bingo.jpeg
    "5.jpeg",   // Brown Organic Burger Presentation.jpg
    "6.jpeg",   // comercializadora.jpeg
    "7.jpeg",   // descarga (2).jfif
    "8.jpeg",   // Empleabilidad domestica.jpeg
    "9.jpeg",   // Flyer Volante Salón de belleza servicios Moderno Delicado Rosa.png
    "10.jpeg",  // Historia de Instagram Hamburguesa Moderno Llamativo Rojo y Amarillo - Tu historia - Google Chrome 25_03_2026 5_25_04 p. m..png
    "11.jpeg",  // idamar .jpeg
    "12.jpeg",  // idamar2.jpeg
    "13.jpeg",  // idamar3.jpeg
    "14.jpeg",  // img.jpeg
    "15.jpeg",  // img1.jpeg
    "16.jpeg",  // img10.jpeg
    "17.jpeg",  // img11.jpeg
    "18.jpeg",  // img12.jpeg
    "19.jpeg",  // img2.jpeg
    "20.jpeg",  // img3.jpeg
    "21.jpeg",  // img4.jpeg
    "22.jpeg",  // img5.jpeg
    "23.jpeg",  // img6.jpeg
    "24.jpeg",  // img8.jpeg
    "25.jpeg",  // img9.jpeg
    "26.jpeg",  // Imperio de la belleza.jpeg
    "27.jpeg",  // logo.jpeg
    "28.jpeg",  // Miniatura de Youtube Tips Viaje Europa Fotográfico Amarillo  (1).png
    "29.jpeg",  // Miniatura de Youtube Tips Viaje Europa Fotográfico Amarillo .png
    "30.jpeg",  // Miniatura Youtube Comparativa Fotográfico Impactante Amarillo.png
    "31.jpeg",  // ofrecemos servicios.jpeg
    "32.jpeg",  // Post De Instagram Vertical Para Negocio Fotografía Moderna Multicolor Hamburguesa.png
    "33.jpeg",  // recorrido.jpeg
    "34.jpeg",  // siempre, yo quise ser mas fuerte.jpeg
    "35.jpeg",  // sprite.jpeg
    "36.jpeg",  // validora rips.jpeg
    "37.jpeg",  // Empleabilidad domestica.jpeg (duplicado)
    
    // Video 38
    "38.mp4",   // Flyer Volante Salón de belleza servicios Moderno Delicado Rosa.png (VIDEO)
    
    // Imágenes 39-55
    "39.jpeg",  // Historia de Instagram Hamburguesa Moderno Llamativo Rojo y Amarillo - Tu historia - Google Chrome 25_03_2026 5_25_04 p. m..png
    "40.jpeg",  // Artist ig_ ynad_draw.jfif
    "41.jpeg",  // gif.jfif
    "42.jpeg",  // descarga (2).jfif
    "43.jpeg",  // Empleabilidad domestica.jpeg
    "44.jpeg",  // Imperio de la belleza.jpeg
    "45.jpeg",  // logo.jpeg
    "46.jpeg",  // Miniatura de Youtube Tips Viaje Europa Fotográfico Amarillo  (1).png
    "47.jpeg",  // Miniatura de Youtube Tips Viaje Europa Fotográfico Amarillo .png
    "48.jpeg",  // Miniatura Youtube Comparativa Fotográfico Impactante Amarillo.png
    "49.jpeg",  // ofrecemos servicios.jpeg
    "50.jpeg",  // Post De Instagram Vertical Para Negocio Fotografía Moderna Multicolor Hamburguesa.png
    "51.jpeg",  // recorrido.jpeg
    "52.jpeg",  // siempre, yo quise ser mas fuerte.jpeg
    "53.jpeg",  // sprite.jpeg
    "54.jpeg",  // validora rips.jpeg
    "55.jpeg",  // VT learning machine.jpeg
    
    // Videos 56-61
    "56.mp4",   // Video Bienvenidos Introducción De Taller Dinámico Negro Y Blanco.mp4 (VIDEO)
    "57.mp4",   // reservado para video
    "58.mp4",   // reservado para video
    "59.mp4",   // reservado para video
    "60.mp4",   // reservado para video
    "61.mp4",   // reservado para video
    
    // Imagen 62
    "62.jpeg",  // WhatsApp Image 2026-03-25 at 4.36.54 PM.jpeg
    
    // Nuevos elementos (63 en adelante)
    "63.mp4",   // VIDEO
    "64.jpeg",  // IMAGEN
    "65.mp4",   // VIDEO
    "66.jpeg",  // IMAGEN
    "67.jpeg",  // IMAGEN
    "68.mp4",   // VIDEO
    "69.jpeg",  // IMAGEN
    "70.mp4",   // VIDEO
    "71.mp4",   // VIDEO
    "72.mp4",   // VIDEO
    "73.mp4",   // VIDEO
    "74.mp4",   // VIDEO
    "75.mp4",   // VIDEO
    "76.mp4"    // VIDEO
];

    const imageDescriptions = {
        "bingo.jpeg": "🎲 Noche de Bingo: energía y diversión capturada. Una experiencia única llena de colores, risas y momentos inolvidables que reflejan la alegría compartida.",
        "ofrecemos servicios.jpeg": "✨ Ofrecemos servicios creativos con calidad única. Diseño gráfico, branding y fotografía profesional para destacar tu marca.",
        "recorrido.jpeg": "🚶 Recorrido visual: perspectivas que inspiran. Cada rincón cuenta una historia, cada ángulo revela una nueva emoción.",
        "validora rips.jpeg": "⚡ Validora RIPS: diseño digital con carácter. Innovación y tecnología fusionadas para crear experiencias únicas.",
        "WhatsApp Image 2026-03-25 at 4.36.54 PM.jpeg": "📸 Fotografía espontánea: instante puro capturado en su máxima expresión. La belleza de lo cotidiano.",
        "Miniatura de Youtube Tips Viaje Europa Fotográfico Amarillo  (1).png": "✈️ Tips de viaje: mirada europea, estilo Yeff_hur. Descubre los mejores lugares para fotografiar en tu próximo viaje.",
        "Post De Instagram Vertical Para Negocio Fotografía Moderna Multicolor Hamburguesa.png": "🍔 Branding moderno: hamburguesa con alma visual. Comida que se convierte en arte.",
        "Miniatura de Youtube Tips Viaje Europa Fotográfico Amarillo .png": "🇪🇺 Consejos visuales para viajeros creativos. Aprende a capturar la esencia de cada destino.",
        "Miniatura Youtube Comparativa Fotográfico Impactante Amarillo.png": "📊 Comparativa visual: el arte de elegir. Analizamos diferentes estilos fotográficos para inspirarte.",
        "Brown Organic Burger Presentation.jpg": "🍔 Presentación orgánica: estética natural que resalta los ingredientes frescos y la pasión por la buena comida.",
        "Flyer Volante Salón de belleza servicios Moderno Delicado Rosa.png": "💇‍♀️ Belleza y delicadeza: diseño para salón que transmite elegancia, profesionalismo y un toque moderno y fresco.",
        "Historia de Instagram Hamburguesa Moderno Llamativo Rojo y Amarillo - Tu historia - Google Chrome 25_03_2026 5_25_04 p. .m..png": "🔥 Historia vibrante: paleta llamativa que captura la atención y comunica energía, pasión y dinamismo.",
        "arrunchis.jpeg": "🤍 Arrunches: calidez y ternura en cada detalle. Momentos de conexión genuina que trascienden la imagen.",
        "sprite.jpeg": "🥤 Sprite: refrescante concepto visual que combina frescura, juventud y estilo urbano.",
        "idamar .jpeg": "👑 Idamar: esencia femenina poderosa que irradia confianza, belleza natural y autenticidad.",
        "idamar2.jpeg": "🌸 Idamar sesión: elegancia natural capturada en cada toma, resaltando la belleza interior y exterior.",
        "idamar3.jpeg": "📷 Idamar: luz y actitud. La fotografía como expresión del carácter y la personalidad única.",
        "arreglando telefono.jpeg": "🔧 Reparando momentos: creatividad técnica aplicada a soluciones innovadoras con estilo.",
        "arreglando telefono2.jpeg": "📱 Detalle técnico con estilo. La precisión y el arte se encuentran en cada intervención.",
        "comercializadora.jpeg": "🏢 Comercializadora: visión corporativa moderna que comunica confianza, profesionalismo y resultados.",
        "Imperio de la belleza.jpeg": "💄 Imperio Belleza: glamour y sofisticación en su máxima expresión. Estilo, elegancia y tendencia.",
        "VT learning machine.jpeg": "🤖 VT Learning: innovación educativa que transforma la manera de aprender mediante tecnología de vanguardia.",
        "img1.jpeg": "🌿 Paisaje interior: composición artística que invita a la reflexión y conexión con lo esencial.",
        "img2.jpeg": "🎨 Texturas y emociones entrelazadas en una danza visual que despierta los sentidos.",
        "img3.jpeg": "🖼️ Serie conceptual: mirada única sobre la realidad, explorando nuevas formas de expresión artística.",
        "img4.jpeg": "⭐ Destellos de creatividad que iluminan el camino hacia nuevas perspectivas y horizontes visuales.",
        "img5.jpeg": "🌀 Armonía visual en movimiento. La fluidez y el equilibrio se funden en composiciones dinámicas y cautivadoras.",
        "img6.jpeg": "✨ Fotografía con alma. Cada imagen cuenta una historia, cada historia deja una huella imborrable."
    };
    
    const defaultImageDesc = "🖼️ Obra visual | Yeff_hur Studio - Arte contemporáneo con identidad única";

    const imageDescriptionsByName = {};
    Object.keys(imageDescriptions).forEach((key) => {
        const name = getFileName(key);
        if (name) imageDescriptionsByName[name] = imageDescriptions[key];
    });

    function normalizeGalleryPath(src) {
        if (!src || typeof src !== 'string') return src;
        let clean = src.trim()
            .replace(/\\/g, '/')          // Windows path normalizado
            .replace(/^\.\//, '')         // ./ y otras variantes locales
            .replace(/^\/+/, '')           // quitar slash inicial para rutas relativas
            .replace(/\s+/g, ' ');         // dejar espacios limpios
        return clean;
    }

    function getFileName(src) {
        if (!src || typeof src !== 'string') return src;
        const clean = normalizeGalleryPath(src);
        const parts = clean.split('/').filter(Boolean);
        return parts.length ? parts[parts.length - 1] : clean;
    }

    let galleryPathPrefix = ''; // la carpeta gallery fue eliminada, usar raíz

    function buildGalleryPath(src) {
        const fileName = getFileName(src);
        if (!galleryPathPrefix) return fileName;
        return `${galleryPathPrefix}/${fileName}`;
    }

    function encodeGalleryUrl(src) {
        const path = normalizeGalleryPath(src);
        return path
            .split('/')
            .map(segment => encodeURIComponent(segment))
            .join('/');
    }

    const specialBlocks = []; // Se deshabilitan bloques externos que no estén en la carpeta local.
    
    const textBlocks = [
        { title: "Esencia Ancestral", desc: "Arte que conecta raíces y futuro. Cada pieza nace del alma y trasciende el tiempo.", icon: "fas fa-feather-alt", message: "✨ Conexión creativa ✨" },
        { title: "Mirada Única", desc: "Perspectivas frescas, composiciones que emocionan y transforman la realidad en poesía visual.", icon: "fas fa-eye", message: "👁️ Abre los sentidos" },
        { title: "Luz Interior", desc: "Brillo natural, sin artificios. El arte como refugio del espíritu creativo.", icon: "fas fa-sun", message: "☀️ Brilla con autenticidad" },
        { title: "Armonía Visual", desc: "Equilibrio y belleza en cada detalle. La perfección se encuentra en la sutileza.", icon: "fas fa-palette", message: "🎨 Paleta de emociones" }
    ];
    
    let muroItems = [];

    function populateMuroItems() {
        muroItems = [];
        // Dejar solo texto + imágenes/videos del directorio gallery
        textBlocks.forEach(txt => muroItems.push({ kind: "text", data: txt }));
        normalImages.forEach((src, idx) => {
            const fileName = getFileName(src);
            const fileUri = buildGalleryPath(fileName);
            const lower = fileName.toLowerCase();
            if (lower.endsWith('.mp4') || lower.endsWith('.webm') || lower.endsWith('.ogg') || lower.endsWith('.mov') || lower.endsWith('.avi')) {
                muroItems.push({ kind: "video", data: { url: fileUri, alt: `Video ${idx+1}`, fileName } });
            } else {
                muroItems.push({ kind: "image", data: { url: fileUri, alt: `Obra ${idx+1}`, fileName } });
            }
        });
    }

    async function getGalleryImagesFromDirectory() {
        const found = await scanDirectoryForMedia('gallery/');
        if (found.length) {
            galleryPathPrefix = 'gallery';
            return found;
        }

        const foundRoot = await scanDirectoryForMedia('./');
        if (foundRoot.length) {
            galleryPathPrefix = '';
            return foundRoot;
        }

        return [];
    }

    async function scanDirectoryForMedia(pathDir) {
        try {
            const res = await fetch(pathDir);
            if (!res.ok) return [];
            const html = await res.text();
            if (!html) return [];
            const doc = new DOMParser().parseFromString(html, 'text/html');
            const links = Array.from(doc.querySelectorAll('a')).map(a => a.getAttribute('href') || '').filter(href => href);
            const mediaFiles = links
                .map(href => href.replace(/\?.*$/, ''))
                .filter(file => /\.(jpe?g|jfif|png|gif|webp|bmp|svg|mp4|webm|ogg|mov|avi)$/i.test(file))
                .map(file => file.replace(/^\/+/, ''))
                .map(file => file.startsWith('gallery/') ? file.slice(8) : file)
                .map(file => getFileName(file));
            return Array.from(new Set(mediaFiles));
        } catch (err) {
            return [];
        }
    }

    async function initializeGallery() {
        let discoveredImages = [];

        if (window.location.protocol !== 'file:') {
            discoveredImages = await getGalleryImagesFromDirectory();
        }

        if (discoveredImages.length > 0) {
            normalImages = Array.from(new Set([...normalImages, ...discoveredImages]));
            galleryPathPrefix = galleryPathPrefix || '';
            showFloatingMessage(`✅ ${discoveredImages.length} imágenes detectadas dinámicamente`);
        } else {
            normalImages = Array.from(new Set(normalImages));
            showFloatingMessage("⚠️ No se detectó listado dinámico; usando lista estática completa.");
        }

        normalImages = normalImages.map(getFileName);
        normalImages = Array.from(new Set(normalImages));
        populateMuroItems();
        muroItems = shuffleArray(muroItems);
        buildWall();
    }
    
    function shuffleArray(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }
    muroItems = shuffleArray(muroItems);
    
    function showFloatingMessage(text) {
        const msgDiv = document.createElement("div");
        msgDiv.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: #1e293b;
            color: white;
            padding: 10px 22px;
            border-radius: 40px;
            font-weight: 500;
            z-index: 3000;
            font-size: 0.85rem;
            backdrop-filter: blur(12px);
            animation: msgFade 2s ease forwards;
            pointer-events: none;
            font-family: inherit;
            white-space: nowrap;
            box-shadow: 0 8px 20px rgba(0,0,0,0.1);
        `;
        msgDiv.innerHTML = `<i class="fas fa-sparkle" style="margin-right:6px;"></i> ${text}`;
        document.body.appendChild(msgDiv);
        const style = document.createElement("style");
        style.textContent = `
            @keyframes msgFade {
                0% { opacity: 0; transform: translateX(-50%) translateY(20px); }
                15% { opacity: 1; transform: translateX(-50%) translateY(0); }
                85% { opacity: 1; transform: translateX(-50%) translateY(0); }
                100% { opacity: 0; transform: translateX(-50%) translateY(-15px); visibility: hidden; }
            }
        `;
        document.head.appendChild(style);
        setTimeout(() => msgDiv.remove(), 2000);
    }
    
    const muroDiv = document.getElementById("muroDinamico");
    
    function buildWall() {
        muroDiv.innerHTML = "";
        muroItems.forEach((item) => {
            const card = document.createElement("div");
            card.className = "card-box";
            
            if (item.kind === "text") {
                const txt = item.data;
                const textDiv = document.createElement("div");
                textDiv.className = "text-content";
                textDiv.innerHTML = `<i class="${txt.icon}"></i><h3>${txt.title}</h3><p>${txt.desc}</p><span class="small-badge"><i class="fas fa-dove"></i> Yeff_hur</span>`;
                card.appendChild(textDiv);
                const label = document.createElement("div");
                label.className = "card-label";
                label.innerHTML = "<i class='fas fa-comment'></i> Inspiración táctil";
                card.appendChild(label);
                card.addEventListener("click", () => showFloatingMessage(txt.message || `✦ ${txt.title} ✦`));
            } 
            else if (item.kind === "image") {
                const imgUrl = item.data.url;
                const imgElem = document.createElement("img");
                imgElem.src = encodeGalleryUrl(imgUrl);
                imgElem.alt = item.data.alt || "obra visual";
                imgElem.className = "card-media";
                imgElem.onerror = () => {
                    imgElem.src = encodeGalleryUrl(buildGalleryPath(normalImages[0] || "logo.jpeg"));
                };
                card.appendChild(imgElem);
                card.addEventListener("click", (e) => {
                    e.stopPropagation();
                    const baseName = getFileName(imgUrl);
                    const description = imageDescriptionsByName[baseName] || imageDescriptions[imgUrl] || defaultImageDesc;
                    openZoomModal(imgUrl, description);
                });
            }
            else if (item.kind === "video") {
                const vidUrl = item.data.url;
                const videoElem = document.createElement("video");
                videoElem.src = encodeGalleryUrl(vidUrl);
                videoElem.alt = item.data.alt || "video visual";
                videoElem.className = "card-media";
                videoElem.controls = true;
                videoElem.muted = true;
                videoElem.loop = true;
                videoElem.onmouseenter = () => { videoElem.play().catch(() => {}); };
                videoElem.onmouseleave = () => { videoElem.pause(); };
                videoElem.onerror = () => { videoElem.style.display = "none"; };
                card.appendChild(videoElem);
                card.addEventListener("click", (e) => {
                    e.stopPropagation();
                    showFloatingMessage("🎬 VIDEO cargado desde gallery");
                });
            }
            else if (item.kind === "carousel") {
                const block = item.data;
                const previewImg = document.createElement("img");
                previewImg.src = normalizeGalleryPath(block.coverImage);
                previewImg.alt = "galería especial";
                previewImg.className = "card-media";
                previewImg.onerror = () => { previewImg.src = normalizeGalleryPath(normalImages[0] || "logo.jpeg"); };
                card.appendChild(previewImg);
                card.addEventListener("click", () => {
                    openCarouselModal(block.gallery, block.collectionDesc || "📸 Colección especial");
                    showFloatingMessage("📸 Explora la serie completa");
                });
            }
            muroDiv.appendChild(card);
        });
    }
    
    // Función para cerrar modales instantáneamente (sin animación)
    function closeModalInstant(modalElement) {
        if (!modalElement.classList.contains('active')) return;
        modalElement.classList.remove('active');
    }
    
    // Modal Zoom
    const zoomModal = document.getElementById("zoomModal");
    const zoomImage = document.getElementById("zoomImage");
    const zoomImageWrapper = document.getElementById("zoomImageWrapper");
    const zoomDescriptionSpan = document.getElementById("zoomDescription");
    const closeZoomBtn = document.getElementById("closeZoomBtn");
    let hammerInstance = null;
    let swipeCloseHammer = null;
    
    function openZoomModal(imgSrc /*, description */) {
        let srcToUse = imgSrc;
        try {
            const maybeUrl = new URL(imgSrc, window.location.href);
            if (maybeUrl.origin === window.location.origin) {
                srcToUse = maybeUrl.pathname.replace(/^\//, '');
            } else {
                srcToUse = imgSrc;
            }
        } catch (ex) {
            // no es URL absoluta, usar tal cual
            srcToUse = imgSrc;
        }

        const encodedSrc = /^(https?:)?\/\//i.test(srcToUse)
            ? srcToUse
            : encodeGalleryUrl(srcToUse);

        zoomImage.classList.remove('error');
        zoomImage.classList.remove('visible');
        zoomImage.style.transform = "scale(1)";
        zoomImage.alt = description || "Imagen ampliada";

        zoomImage.onload = () => {
            zoomImage.classList.add('visible');
            zoomImage.classList.remove('error');
        };

        zoomImage.onerror = () => {
            zoomImage.classList.add('error');
            zoomImage.src = 'logo.jpeg';
            zoomImage.alt = 'Error cargando imagen';
            showFloatingMessage('⚠️ No se pudo cargar la imagen, mostrando alternativa.');
        };

        zoomImage.src = encodedSrc;
        // Se oculta la descripción para mostrar solo la imagen en pantalla completa
        // zoomDescriptionSpan.innerHTML = `<i class="fas fa-camera"></i> ${description}`;
        zoomModal.classList.add("active");
        
        // Configurar pinch zoom
        if (hammerInstance) hammerInstance.destroy();
        const mc = new Hammer.Manager(zoomImage);
        const pinch = new Hammer.Pinch();
        mc.add(pinch);
        let currentScale = 1;
        mc.on("pinchstart", () => { currentScale = parseFloat(zoomImage.style.transform.replace("scale(", "").replace(")", "")) || 1; });
        mc.on("pinchmove", (e) => {
            let newScale = currentScale * e.scale;
            newScale = Math.min(Math.max(newScale, 1), 3);
            zoomImage.style.transform = `scale(${newScale})`;
        });
        hammerInstance = mc;
        
        // Configurar swipe hacia abajo para cerrar instantáneamente
        if (swipeCloseHammer) swipeCloseHammer.destroy();
        const swipeMc = new Hammer.Manager(zoomImageWrapper);
        const swipeDown = new Hammer.Swipe({ direction: Hammer.DIRECTION_VERTICAL, threshold: 30, velocity: 0.2 });
        swipeMc.add(swipeDown);
        swipeMc.on("swipedown", () => {
            closeModalInstant(zoomModal);
            // Limpiar instancias después de cerrar
            if (hammerInstance) { hammerInstance.destroy(); hammerInstance = null; }
            if (swipeCloseHammer) { swipeCloseHammer.destroy(); swipeCloseHammer = null; }
        });
        swipeCloseHammer = swipeMc;
    }
    
    function closeZoom() { 
        closeModalInstant(zoomModal);
        if (hammerInstance) { hammerInstance.destroy(); hammerInstance = null; }
        if (swipeCloseHammer) { swipeCloseHammer.destroy(); swipeCloseHammer = null; }
        zoomImage.classList.remove('full-screen-logo');
        zoomImage.style.maxWidth = '';
        zoomImage.style.maxHeight = '';
        zoomImage.classList.remove('visible', 'error');
        zoomImage.onload = null;
        zoomImage.onerror = null;
    }
    
    function openLogoFullscreen() {
        const logoEl = document.querySelector('.logo-area .page-logo');
        if (!logoEl) return;
        const src = logoEl.getAttribute('src') || logoEl.src;
        openZoomModal(src);
        zoomImage.classList.add('full-screen-logo');
        zoomImage.style.maxWidth = '100%';
        zoomImage.style.maxHeight = '100%';
    }

    const logoFull = document.querySelector('.logo-area .page-logo');
    if (logoFull) {
        logoFull.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            openLogoFullscreen();
        });
    }

    zoomModal.addEventListener("click", (e) => { if (e.target === zoomModal) closeZoom(); });
    closeZoomBtn.addEventListener("click", closeZoom);
    
    // Modal Carrusel
    const carModal = document.getElementById("carouselModal");
    const carImg = document.getElementById("carouselMainImg");
    const carouselFrame = document.getElementById("carouselFrame");
    const prevBtn = document.getElementById("prevCarBtn");
    const nextBtn = document.getElementById("nextCarBtn");
    const closeCarBtn = document.getElementById("closeCarBtn");
    const carCounterSpan = document.getElementById("carCounter");
    const carouselDescriptionSpan = document.getElementById("carouselDescription");
    let currentGallery = [];
    let currentIdx = 0;
    let carouselSwipeNav = null;
    let carouselSwipeClose = null;
    
    function openCarouselModal(images, collectionDesc) {
        currentGallery = images;
        currentIdx = 0;
        // Ocultar descripción para que solo se muestre la imagen
        carouselDescriptionSpan.innerHTML = "";
        updateCarousel();
        carModal.classList.add("active");
        
        // Configurar swipe para navegación en la imagen
        setupCarouselSwipe();
        
        // Configurar swipe hacia abajo para cerrar instantáneamente
        if (carouselSwipeClose) carouselSwipeClose.destroy();
        const closeSwipe = new Hammer.Manager(carouselFrame);
        const swipeDownClose = new Hammer.Swipe({ direction: Hammer.DIRECTION_VERTICAL, threshold: 30, velocity: 0.2 });
        closeSwipe.add(swipeDownClose);
        closeSwipe.on("swipedown", () => {
            closeModalInstant(carModal);
            if (carouselSwipeNav) { carouselSwipeNav.destroy(); carouselSwipeNav = null; }
            if (carouselSwipeClose) { carouselSwipeClose.destroy(); carouselSwipeClose = null; }
        });
        carouselSwipeClose = closeSwipe;
    }
    
    function setupCarouselSwipe() {
        if (carouselSwipeNav) carouselSwipeNav.destroy();
        
        const mc = new Hammer.Manager(carImg);
        const swipe = new Hammer.Swipe({ direction: Hammer.DIRECTION_HORIZONTAL });
        mc.add(swipe);
        
        mc.on("swipeleft", () => {
            nextImg();
        });
        mc.on("swiperight", () => {
            prevImg();
        });
        
        carouselSwipeNav = mc;
    }
    
    function updateCarousel() {
        if (currentGallery.length) {
            carImg.src = encodeGalleryUrl(currentGallery[currentIdx]);
            carCounterSpan.innerText = `${currentIdx+1} / ${currentGallery.length}`;
            // Sin descripción de texto para mantener solo imágenes
            carouselDescriptionSpan.innerHTML = "";
        }
    }
    function nextImg() { if (currentGallery.length) { currentIdx = (currentIdx + 1) % currentGallery.length; updateCarousel(); } }
    function prevImg() { if (currentGallery.length) { currentIdx = (currentIdx - 1 + currentGallery.length) % currentGallery.length; updateCarousel(); } }
    prevBtn.addEventListener("click", prevImg);
    nextBtn.addEventListener("click", nextImg);
    
    function closeCarousel() {
        closeModalInstant(carModal);
        if (carouselSwipeNav) { carouselSwipeNav.destroy(); carouselSwipeNav = null; }
        if (carouselSwipeClose) { carouselSwipeClose.destroy(); carouselSwipeClose = null; }
    }
    
    closeCarBtn.addEventListener("click", closeCarousel);
    carModal.addEventListener("click", (e) => { if (e.target === carModal) closeCarousel(); });
    
    document.addEventListener("keydown", (e) => {
        if (carModal.classList.contains("active")) {
            if (e.key === "ArrowLeft") { prevImg(); e.preventDefault(); }
            else if (e.key === "ArrowRight") { nextImg(); e.preventDefault(); }
            else if (e.key === "Escape") { closeCarousel(); }
        } else if (zoomModal.classList.contains("active") && e.key === "Escape") { closeZoom(); }
    });
    
    // ========== VIDEO EN FOOTER ==========
    const footerVideo = document.getElementById("footerVideo");
    const contactButtonsDiv = document.getElementById("contactButtons");
    const videoMessageSpan = document.getElementById("videoMessage");
    let videoEnded = false;
    let videoStarted = false;
    let videoDuration = 0;
    
    footerVideo.addEventListener('loadedmetadata', () => {
        videoDuration = footerVideo.duration;
    });
    
    const footerElement = document.querySelector('footer');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !videoStarted && !videoEnded) {
                footerVideo.classList.add('visible');
                const playPromise = footerVideo.play();
                if (playPromise !== undefined) {
                    playPromise.then(() => {
                        videoStarted = true;
                        showFloatingMessage("🎬 Video comenzó · experiencia visual exclusiva");
                        const durationToUse = (videoDuration > 0 && videoDuration <= 30) ? videoDuration * 1000 : 22000;
                        const fallbackTimer = setTimeout(() => {
                            if (!videoEnded && videoStarted) {
                                finishVideo();
                            }
                        }, durationToUse);
                        footerVideo.fallbackTimer = fallbackTimer;
                    }).catch(error => {
                        showFloatingMessage("👆 Toca la pantalla para iniciar la experiencia");
                        const startVideoHandler = () => {
                            footerVideo.play().then(() => {
                                videoStarted = true;
                                showFloatingMessage("🎬 Video comenzó");
                                document.removeEventListener('click', startVideoHandler);
                            }).catch(e => console.log('Error:', e));
                        };
                        document.addEventListener('click', startVideoHandler, { once: true });
                    });
                }
            }
        });
    }, { threshold: 0.3 });
    
    observer.observe(footerElement);
    
    function finishVideo() {
        if (videoEnded) return;
        videoEnded = true;
        if (footerVideo.fallbackTimer) {
            clearTimeout(footerVideo.fallbackTimer);
            footerVideo.fallbackTimer = null;
        }
        if (!footerVideo.paused) footerVideo.pause();
        if (videoMessageSpan) {
            videoMessageSpan.style.opacity = '0';
            setTimeout(() => {
                if (videoMessageSpan) videoMessageSpan.style.display = 'none';
            }, 500);
        }
        contactButtonsDiv.classList.add('active');
        showFloatingMessage("✨ ¡Gracias por ver! Conecta con Yeff_hur Studio ✨");
        observer.disconnect();
    }
    
    footerVideo.addEventListener('ended', () => { if (!videoEnded) finishVideo(); });
    footerVideo.addEventListener('error', () => { if (!videoEnded && videoStarted) setTimeout(() => finishVideo(), 1000); });
    
    // Botones de contacto
    const phoneBtn = document.getElementById("phoneNumberBtn");
    if (phoneBtn) phoneBtn.addEventListener("click", () => { window.open("https://wa.me/573126267355", "_blank"); showFloatingMessage("💬 Escríbenos por WhatsApp"); });
    document.querySelectorAll(".social-icon").forEach(icon => {
        icon.addEventListener("click", (e) => {
            e.stopPropagation();
            const link = icon.getAttribute("data-link");
            if (link) { window.open(link, "_blank"); showFloatingMessage("🌐 Conectando con Yeff_hur"); }
        });
    });
    
    // Swipe down en móviles para activar pantalla completa
    function requestFullscreenMode() {
        const el = document.documentElement;
        if (document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement) {
            return; // ya está en modo full screen
        }
        if (el.requestFullscreen) {
            el.requestFullscreen().catch(() => {});
        } else if (el.webkitRequestFullscreen) {
            el.webkitRequestFullscreen();
        } else if (el.mozRequestFullScreen) {
            el.mozRequestFullScreen();
        } else if (el.msRequestFullscreen) {
            el.msRequestFullscreen();
        }
    }

    function initSwipeDownFullscreen() {
        if (!('ontouchstart' in window)) return; // solo móviles/táctil

        let startY = null;
        let startX = null;

        document.body.addEventListener('touchstart', (e) => {
            if (e.touches.length !== 1) return;
            startY = e.touches[0].clientY;
            startX = e.touches[0].clientX;
        }, { passive: true });

        document.body.addEventListener('touchend', (e) => {
            if (startY === null || e.changedTouches.length !== 1) return;
            const endY = e.changedTouches[0].clientY;
            const endX = e.changedTouches[0].clientX;
            const deltaY = endY - startY;
            const deltaX = endX - startX;
            startY = null;
            startX = null;

            // Solo swipe vertical hacia abajo con ángulo aceptable
            if (deltaY > 80 && Math.abs(deltaX) < 60) {
                const isAnyModalOpen = (
                    (typeof zoomModal !== 'undefined' && zoomModal.classList.contains('active')) ||
                    (typeof carModal !== 'undefined' && carModal.classList.contains('active')) ||
                    (document.getElementById('storiesModal') && document.getElementById('storiesModal').classList.contains('active'))
                );
                if (!isAnyModalOpen) {
                    requestFullscreenMode();
                }
            }
        }, { passive: true });
    }

    initSwipeDownFullscreen();

    initializeGallery().then(() => {
        setTimeout(() => showFloatingMessage("✨ Galería simple y elegante ✨"), 400);
    });