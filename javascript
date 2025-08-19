document.addEventListener("DOMContentLoaded", () => {
   
    const slideGroups = document.querySelectorAll(".slide-group");
    const bannerDots = document.querySelectorAll(".dots .dot");
    let slideIndex = 0;

    if (slideGroups.length > 0 && bannerDots.length > 0) {
        function showSlide(index) {
            slideIndex = (index + slideGroups.length) % slideGroups.length;
            slideGroups.forEach((group, i) => group.classList.toggle("active", i === slideIndex));
            bannerDots.forEach((dot, i) => dot.classList.toggle("active", i === slideIndex));
        }
        
        bannerDots.forEach((dot, i) => dot.addEventListener("click", () => showSlide(i)));

        setInterval(() => showSlide(slideIndex + 1), 5000);
        showSlide(slideIndex);
    }

  
    const produtoSections = document.querySelectorAll(".produtos");

    produtoSections.forEach(section => {
        const listaProdutos = section.querySelector(".lista-produtos");
        const produtos = listaProdutos.querySelectorAll(".produto");
        const prevButton = section.querySelector(".prod-prev");
        const nextButton = section.querySelector(".prod-next");
        const prodDotsContainer = section.querySelector(".prod-dots");
        const produtoControls = section.querySelector(".produto-controls");

        if (!listaProdutos || !produtos.length || !produtoControls) return;

        const itemsPerPage = 4;
        const totalPages = Math.ceil(produtos.length / itemsPerPage);
        let currentPage = 0;

        if (totalPages <= 1) {
            if (produtoControls) produtoControls.style.display = 'none';
            return;
        }

        function updateCarousel() {
            const containerWidth = listaProdutos.parentElement.offsetWidth;
            const scrollAmount = currentPage * containerWidth;
            listaProdutos.style.transform = `translateX(-${scrollAmount}px)`;
            const dots = prodDotsContainer.querySelectorAll(".prod-dot");
            dots.forEach((dot, index) => dot.classList.toggle("active", index === currentPage));
        }

        function setupDots() {
            prodDotsContainer.innerHTML = "";
            for (let i = 0; i < totalPages; i++) {
                const dot = document.createElement("span");
                dot.classList.add("prod-dot");
                if (i === 0) dot.classList.add("active");
                dot.addEventListener("click", () => {
                    currentPage = i;
                    updateCarousel();
                });
                prodDotsContainer.appendChild(dot);
            }
        }

        if (nextButton) {
            nextButton.addEventListener("click", () => {
                currentPage = (currentPage + 1) % totalPages;
                updateCarousel();
            });
        }

        if (prevButton) {
            prevButton.addEventListener("click", () => {
                currentPage = (currentPage - 1 + totalPages) % totalPages;
                updateCarousel();
            });
        }

        setupDots();
        updateCarousel();
        window.addEventListener('resize', updateCarousel);
    });

    const depoimentosLista = document.querySelector(".depoimentos-lista");
    if (depoimentosLista) {
        const depoimentos = document.querySelectorAll(".depoimento-card");
        const depoimentosDotsContainer = document.querySelector(".depoimentos-dots");
        const itemsPerPage = 3;
        let totalPages = depoimentos.length;
        let currentPage = 0;

        if (window.innerWidth < 1024) {
             totalPages = depoimentos.length;
        } else {
             totalPages = Math.max(1, depoimentos.length - itemsPerPage + 1);
        }

        function updateDepoimentosCarousel() {
            const cardWidth = depoimentos[0].offsetWidth;
            const gap = 30;
            
            depoimentosLista.style.width = `${(cardWidth * depoimentos.length) + (gap * (depoimentos.length - 1))}px`;

            const scrollAmount = currentPage * (cardWidth + gap);
            depoimentosLista.style.transform = `translateX(-${scrollAmount}px)`;

            const dots = depoimentosDotsContainer.querySelectorAll(".dot");
            dots.forEach((dot, index) => {
                dot.classList.toggle("active", index === currentPage);
            });
        }

        function setupDepoimentosDots() {
            depoimentosDotsContainer.innerHTML = "";
            for (let i = 0; i < totalPages; i++) {
                const dot = document.createElement("span");
                dot.classList.add("dot");
                if (i === 0) dot.classList.add("active");
                dot.addEventListener("click", () => {
                    currentPage = i;
                    updateDepoimentosCarousel();
                });
                depoimentosDotsContainer.appendChild(dot);
            }
        }

        if (depoimentos.length > 1) {
            setupDepoimentosDots();
            updateDepoimentosCarousel();
            window.addEventListener('resize', () => {
                if (window.innerWidth < 1024) {
                    totalPages = depoimentos.length;
                } else {
                    totalPages = Math.max(1, depoimentos.length - itemsPerPage + 1);
                }
                currentPage = 0;
                setupDepoimentosDots();
                updateDepoimentosCarousel();
            });
        }
    }
});