document.addEventListener('DOMContentLoaded', () => {
    const homepage = document.getElementById('homepage');
    const configuratorSection = document.getElementById('configurator');
    const designGrillzBtns = document.querySelectorAll('a[href="#configurator"]');
    const navLinks = document.querySelectorAll('.main-nav a, .logo');

    const grillzPreview = document.getElementById('grillz-preview');
    const grillzPreviewPlaceholderText = document.querySelector('.grillz-preview-placeholder .placeholder-text');

    const teethClickableArea = document.getElementById('teeth-clickable-area');
    const selectedTeethCountDisplay = document.getElementById('selected-teeth-count');
    const clearSelectionBtn = document.getElementById('clear-selection');
    const totalPriceDisplay = document.getElementById('total-price');

    const steps = document.querySelectorAll('.configurator-step');
    const step1Teeth = document.getElementById('step-1-teeth');
    const step2Material = document.getElementById('step-2-material');
    const step3Stones = document.getElementById('step-3-stones');
    const step4Style = document.getElementById('step-4-style');

    const nextToMaterialBtn = document.getElementById('next-to-material');
    const prevFromMaterialBtn = document.getElementById('prev-from-material');
    const nextToStonesBtn = document.getElementById('next-to-stones');
    const prevFromStonesBtn = document.getElementById('prev-from-stones');
    const nextToStyleBtn = document.getElementById('next-to-style');
    const prevFromStyleBtn = document.getElementById('prev-from-style');
    const addToCartFinalBtn = document.getElementById('add-to-cart-final');


    const cartToggleBtn = document.getElementById('cart-toggle');
    const cartItemCountSpan = document.getElementById('cart-item-count');
    const cartPopup = document.getElementById('cart-popup');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPriceSpan = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    const clearCartBtn = document.getElementById('clear-cart-btn');

    const carouselTrack = document.getElementById('carousel-track');
    const carouselPrevBtn = document.querySelector('#featured-grillz-carousel .carousel-nav.prev');
    const carouselNextBtn = document.querySelector('#featured-grillz-carousel .carousel-nav.next');
    let carouselPosition = 0;


    const hamburgerMenu = document.getElementById('hamburger-menu');
    const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
    const mobileNavCloseBtn = document.getElementById('mobile-nav-close');
    const mobileNavLinks = document.querySelectorAll('#mobile-nav-overlay .nav-link');

    const itemDetailModalOverlay = document.getElementById('item-detail-modal-overlay');
    const itemDetailModal = document.getElementById('item-detail-modal');
    const itemDetailModalCloseBtn = document.getElementById('item-detail-modal-close');
    const modalItemImage = document.getElementById('modal-item-image');
    const modalItemName = document.getElementById('modal-item-name');
    const modalItemDescription = document.getElementById('modal-item-description');
    const modalItemPriceValue = document.getElementById('modal-item-price-value');
    const modalAddToCartBtn = document.getElementById('modal-add-to-cart-btn');


    let selectedTeeth = new Set();
    let currentConfig = {
        material: null,
        stones: null,
        style: null
    };

    let cart = [];

    const prices = {
        base_per_tooth: 50,
        '10k_yellow_gold': 100,
        '14k_yellow_gold': 150,
        '18k_yellow_gold': 200,
        'platinum': 300,
        'silver': 80,
        '14k_white_gold': 160,
        '14k_rose_gold': 155,
        'no_stones': 0,
        'zirconia_pave': 50,
        'diamond_pave': 200,
        'single_diamond': 100,
        'classic_cap': 0,
        'open_window': 20,
        'fang': 30,
        'grillz_cut': 25
    };

    const materialNames = {
        '10k_yellow_gold': '10K Yellow Gold',
        '14k_yellow_gold': '14K Yellow Gold',
        '18k_yellow_gold': '18K Yellow Gold',
        'platinum': 'Platinum',
        'silver': 'Sterling Silver',
        '14k_white_gold': '14K White Gold',
        '14k_rose_gold': '14K Rose Gold'
    };

    const stoneNames = {
        'no_stones': 'None',
        'zirconia_pave': 'Zirconia Pave',
        'diamond_pave': 'Diamond Pave',
        'single_diamond': 'Single Diamond'
    };

    const styleNames = {
        'classic_cap': 'Classic Cap',
        'open_window': 'Open Window',
        'fang': 'Fang',
        'grillz_cut': 'Grillz Cut'
    };

    const topToothIds = ['R3', 'R2', 'R1', 'L1', 'L2', 'L3'];
    const bottomToothIds = ['R3B', 'R2B', 'R1B', 'L1B', 'L2B', 'L3B'];

    const materialPreviewImages = {
        '10k_yellow_gold': 'images/10kyg.jpg',
        '14k_yellow_gold': 'images/14kyg.jpg',
        '18k_yellow_gold': 'images/18kyg.png',
        'platinum': 'images/plat.png',
        'silver': 'images/ss.png',
        '14k_white_gold': 'images/14kwg.png',
        '14k_rose_gold': 'images/14krg.png',
        'default': 'images/classic.jpg'
    };

    const stonePreviewImages = {
        'no_stones': 'images/nostone.jpg',
        'zirconia_pave': 'images/zp.jpg',
        'diamond_pave': 'images/dp.png',
        'single_diamond': 'images/sd.png',
    };

    const stylePreviewImages = {
        'classic_cap': 'images/cc.png',
        'open_window': 'images/ow.png',
        'fang': 'images/fang.png',
        'grillz_cut': 'images/gc.png',
    };

    const featuredGrillzItems = [
        {
            id: 'featured-1',
            name: "Classic 6pc Top Set",
            description: "Timeless elegance with a full top set in lustrous 14K Yellow Gold, perfect for making a bold statement without overwhelming.",
            price: 999.00,
            image: "images/14kyg.jpg",
            material: "14K Yellow Gold",
            stones: "None",
            style: "Classic Cap",
            teeth: ['R3', 'R2', 'R1', 'L1', 'L2', 'L3']
        },
        {
            id: 'featured-2',
            name: "Diamond Drip Bottom 4pc",
            description: "A stunning custom piece featuring sparkling diamond accents cascading over your lower four front teeth, crafted from premium Platinum for ultimate brilliance.",
            price: 1599.00,
            image: "images/plat.png",
            material: "Platinum",
            stones: "Diamond Pave",
            style: "Grillz Cut",
            teeth: ['R2B', 'R1B', 'L1B', 'L2B']
        },
        {
            id: 'featured-3',
            name: "Rose Gold Vampire Fangs",
            description: "Unleash your edgy side with these uniquely designed vampire fangs, meticulously crafted in beautiful 14K Rose Gold. A perfect blend of bold and elegant.",
            price: 750.00,
            image: "images/14krg.png",
            material: "14K Rose Gold",
            stones: "None",
            style: "Fang",
            teeth: ['R3', 'L3']
        },
        {
            id: 'featured-4',
            name: "Iced Out Classic 6x6",
            description: "Experience full mouth sparkle with our Iced Out Classic set, covering six upper and six lower teeth. Each piece is encrusted with brilliant diamond pave for an unparalleled shine.",
            price: 2500.00,
            image: "images/14kwg.png",
            material: "18K White Gold",
            stones: "Diamond Pave",
            style: "Classic Cap",
            teeth: ['R3', 'R2', 'R1', 'L1', 'L2', 'L3', 'R3B', 'R2B', 'R1B', 'L1B', 'L2B', 'L3B']
        },
        {
            id: 'featured-5',
            name: "Silver Open Window Duo",
            description: "A modern and subtle statement piece, crafted from high-quality Sterling Silver with a unique open window design on two front teeth. Perfect for a contemporary look.",
            price: 450.00,
            image: "images/ow.png",
            material: "Sterling Silver",
            stones: "None",
            style: "Open Window",
            teeth: ['R1', 'L1']
        }
    ];

    function showStep(stepId) {
        steps.forEach(step => {
            step.classList.remove('active');
        });
        const activeStepElement = document.getElementById(stepId);
        activeStepElement.classList.add('active');

        if (stepId === 'step-1-teeth') {
            teethClickableArea.style.pointerEvents = 'auto';
            teethClickableArea.style.opacity = '1';
        } else {
            teethClickableArea.style.pointerEvents = 'none';
            teethClickableArea.style.opacity = '0.7';
        }
    }

    function updateConfiguratorUI() {
        selectedTeethCountDisplay.textContent = selectedTeeth.size;

        if (selectedTeeth.size > 0) {
            clearSelectionBtn.classList.remove('hidden');
            nextToMaterialBtn.classList.remove('hidden');
        } else {
            clearSelectionBtn.classList.add('hidden');
            nextToMaterialBtn.classList.add('hidden');
            currentConfig = { material: null, stones: null, style: null };
            document.querySelectorAll('input[name="material"]').forEach(radio => radio.checked = false);
            document.querySelectorAll('input[name="stones"]').forEach(radio => radio.checked = false);
            document.querySelectorAll('input[name="style"]').forEach(radio => radio.checked = false);
            showStep('step-1-teeth');
        }
        updatePrice();
        updateGrillzPreview();
    }

    function calculateItemPrice(config) {
        let price = 0;
        if (config.isPreMade) {
            return config.price;
        }

        if (config.teeth && config.teeth.length > 0) {
            price += config.teeth.length * prices.base_per_tooth;
            if (config.material && prices[config.material] !== undefined) {
                price += config.teeth.length * prices[config.material];
            }
            if (config.stones && prices[config.stones] !== undefined) {
                price += config.teeth.length * prices[config.stones];
            }
            if (config.style && prices[config.style] !== undefined) {
                price += config.teeth.length * prices[config.style];
            }
        }
        return price;
    }

    function updatePrice() {
        let calculatedPrice = 0;
        if (selectedTeeth.size > 0) {
            calculatedPrice += selectedTeeth.size * prices.base_per_tooth;

            if (currentConfig.material && prices[currentConfig.material] !== undefined) {
                calculatedPrice += selectedTeeth.size * prices[currentConfig.material];
            }
            if (currentConfig.stones && prices[currentConfig.stones] !== undefined) {
                calculatedPrice += selectedTeeth.size * prices[currentConfig.stones];
            }
            if (currentConfig.style && prices[currentConfig.style] !== undefined) {
                calculatedPrice += selectedTeeth.size * prices[currentConfig.style];
            }
        }
        totalPriceDisplay.textContent = `$${calculatedPrice.toFixed(2)}`;
    }

    function updateGrillzPreview() {
        let imageToDisplay = materialPreviewImages.default;

        if (currentConfig.style && stylePreviewImages[currentConfig.style]) {
            imageToDisplay = stylePreviewImages[currentConfig.style];
        }
        else if (currentConfig.stones && stonePreviewImages[currentConfig.stones]) {
            imageToDisplay = stonePreviewImages[currentConfig.stones];
        }
        else if (currentConfig.material && materialPreviewImages[currentConfig.material]) {
            imageToDisplay = materialPreviewImages[currentConfig.material];
        }

        if (imageToDisplay !== materialPreviewImages.default) {
            grillzPreviewPlaceholderText.style.display = 'none';
        } else {
            grillzPreviewPlaceholderText.style.display = 'flex';
        }
        grillzPreview.src = imageToDisplay;
    }


    function initializeToothBoxes() {
    }

    function updateCartDisplay() {
        cartItemsContainer.innerHTML = '';
        let cartTotal = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-message">Your cart is empty.</p>';
        } else {
            cart.forEach((item, index) => {
                const itemElement = document.createElement('div');
                itemElement.classList.add('cart-item');
                const teethInfo = item.isPreMade ? (item.teeth.length > 0 ? item.teeth.join(', ') : 'N/A') : item.teeth.join(', ');


                itemElement.innerHTML = `
                    <img src="${item.previewImageUrl}" alt="${item.name} Preview" class="cart-item-image">
                    <div class="cart-item-details">
                        <p><strong>${item.name}</strong></p>
                        <p>${item.material} / ${item.stones} / ${item.style}</p>
                        <p>Price: $${item.price.toFixed(2)}</p>
                    </div>
                    <button class="cart-item-remove" data-index="${index}">&times;</button>
                `;
                cartItemsContainer.appendChild(itemElement);
                cartTotal += item.price;
            });
        }

        cartItemCountSpan.textContent = cart.length;
        cartTotalPriceSpan.textContent = `$${cartTotal.toFixed(2)}`;
    }

    function openCartPopup() {
        const overlay = document.querySelector('.cart-overlay');
        if (!overlay) {
            const newOverlay = document.createElement('div');
            newOverlay.classList.add('cart-overlay');
            document.body.appendChild(newOverlay);
            newOverlay.addEventListener('click', closeCartPopup);
        } else {
            overlay.classList.add('visible');
        }

        cartPopup.classList.add('visible');
        document.body.style.overflow = 'hidden';
    }

    function closeCartPopup() {
        const overlay = document.querySelector('.cart-overlay');
        if (overlay) {
            overlay.classList.remove('visible');
        }
        cartPopup.classList.remove('visible');
        document.body.style.overflow = '';
    }

    function addToCartAndResetConfigurator(designSummary) {
        cart.push(designSummary);
        updateCartDisplay();
        openCartPopup();

        selectedTeeth.clear();
        document.querySelectorAll('.tooth-box').forEach(tooth => tooth.classList.remove('selected'));
        document.querySelectorAll('input[name="material"]').forEach(radio => radio.checked = false);
        document.querySelectorAll('input[name="stones"]').forEach(radio => radio.checked = false);
        document.querySelectorAll('input[name="style"]').forEach(radio => radio.checked = false);

        currentConfig = { material: null, stones: null, style: null };
        showStep('step-1-teeth');
        updateConfiguratorUI();
    }

    function addPreMadeItemToCart(itemData) {
        const itemSummary = {
            id: Date.now(),
            name: itemData.name,
            price: itemData.price,
            previewImageUrl: itemData.image,
            isPreMade: true,
            teeth: itemData.teeth ? (Array.isArray(itemData.teeth) ? itemData.teeth : [itemData.teeth]) : [],
            material: itemData.material || 'N/A',
            stones: itemData.stones || 'N/A',
            style: itemData.style || 'N/A'
        };
        cart.push(itemSummary);
        updateCartDisplay();
        openCartPopup();
        console.log('Pre-made Item Added to Cart:', itemSummary);
    }


    function removeItemFromCart(index) {
        cart.splice(index, 1);
        updateCartDisplay();
        if (cart.length === 0) {
            closeCartPopup();
        }
    }

    function clearAllCartItems() {
        cart = [];
        updateCartDisplay();
        closeCartPopup();
    }

    let currentModalItem = null;

    function openItemDetailModal(itemData) {
        currentModalItem = itemData;
        modalItemImage.src = itemData.image;
        modalItemName.textContent = itemData.name;
        modalItemDescription.textContent = itemData.description;
        modalItemPriceValue.textContent = `$${itemData.price.toFixed(2)}`;

        itemDetailModalOverlay.classList.add('visible');
        document.body.style.overflow = 'hidden';
    }

    function closeItemDetailModal() {
        itemDetailModalOverlay.classList.remove('visible');
        document.body.style.overflow = '';
        currentModalItem = null;
    }

    hamburgerMenu.addEventListener('click', () => {
        hamburgerMenu.classList.toggle('active');
        mobileNavOverlay.classList.toggle('active');
        document.body.style.overflow = mobileNavOverlay.classList.contains('active') ? 'hidden' : '';
    });

    mobileNavCloseBtn.addEventListener('click', () => {
        hamburgerMenu.classList.remove('active');
        mobileNavOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerMenu.classList.remove('active');
            mobileNavOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });


    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                if (targetId === 'configurator') {
                    configuratorSection.classList.remove('hidden');
                    setTimeout(() => {
                        configuratorSection.classList.add('animate-on-scroll');
                        configuratorSection.classList.add('is-revealed');
                    }, 50);

                    initializeToothBoxes();
                    showStep('step-1-teeth');
                    updateConfiguratorUI();
                } else {
                    configuratorSection.classList.add('hidden');
                    configuratorSection.classList.remove('is-revealed');
                }
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    designGrillzBtns.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            configuratorSection.classList.remove('hidden');
            setTimeout(() => {
                configuratorSection.classList.add('animate-on-scroll');
                configuratorSection.classList.add('is-revealed');
            }, 50);
            initializeToothBoxes();
            showStep('step-1-teeth');
            updateConfiguratorUI();
            configuratorSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    teethClickableArea.addEventListener('click', (e) => {
        if (e.target.classList.contains('tooth-box')) {
            const toothBox = e.target;
            const toothId = toothBox.dataset.toothId;

            if (selectedTeeth.has(toothId)) {
                selectedTeeth.delete(toothId);
                toothBox.classList.remove('selected');
            } else {
                selectedTeeth.add(toothId);
                toothBox.classList.add('selected');
            }
            updateConfiguratorUI();
        }
    });

    clearSelectionBtn.addEventListener('click', () => {
        selectedTeeth.clear();
        document.querySelectorAll('.tooth-box').forEach(tooth => tooth.classList.remove('selected'));
        document.querySelectorAll('input[name="material"]').forEach(radio => radio.checked = false);
        document.querySelectorAll('input[name="stones"]').forEach(radio => radio.checked = false);
        document.querySelectorAll('input[name="style"]').forEach(radio => radio.checked = false);
        currentConfig = { material: null, stones: null, style: null };

        updateConfiguratorUI();
    });

    document.querySelectorAll('.options-grid').forEach(grid => {
        grid.addEventListener('change', (e) => {
            if (e.target.type === 'radio') {
                const name = e.target.name;
                currentConfig[name] = e.target.value;
                updatePrice();
                if (name === 'material' || name === 'stones' || name === 'style') {
                    updateGrillzPreview();
                }
            }
        });
    });

    nextToMaterialBtn.addEventListener('click', () => {
        if (selectedTeeth.size === 0) {
            alert('Please select at least one tooth first!');
            return;
        }
        showStep('step-2-material');
        if (!currentConfig.material) {
            const firstMaterialRadio = document.querySelector('#step-2-material input[name="material"]');
            if (firstMaterialRadio) {
                firstMaterialRadio.checked = true;
                currentConfig.material = firstMaterialRadio.value;
                updatePrice();
                updateGrillzPreview();
            }
        } else {
                updateGrillzPreview();
        }
    });
    prevFromMaterialBtn.addEventListener('click', () => {
        showStep('step-1-teeth');
        currentConfig.material = null;
        currentConfig.stones = null;
        currentConfig.style = null;
        document.querySelectorAll('input[name="material"]').forEach(radio => radio.checked = false);
        document.querySelectorAll('input[name="stones"]').forEach(radio => radio.checked = false);
        document.querySelectorAll('input[name="style"]').forEach(radio => radio.checked = false);
        updatePrice();
        updateGrillzPreview();
    });

    nextToStonesBtn.addEventListener('click', () => {
        if (!currentConfig.material) {
            alert('Please choose a material first!');
            return;
        }
        showStep('step-3-stones');
        if (!currentConfig.stones) {
            const firstStoneRadio = document.querySelector('#step-3-stones input[name="stones"]');
            if (firstStoneRadio) {
                firstStoneRadio.checked = true;
                currentConfig.stones = firstStoneRadio.value;
                updatePrice();
                updateGrillzPreview();
            }
        } else {
                updateGrillzPreview();
        }
    });
    prevFromStonesBtn.addEventListener('click', () => {
        showStep('step-2-material');
        currentConfig.stones = null;
        currentConfig.style = null;
        document.querySelectorAll('input[name="stones"]').forEach(radio => radio.checked = false);
        document.querySelectorAll('input[name="style"]').forEach(radio => radio.checked = false);
        updatePrice();
        updateGrillzPreview();
    });

    nextToStyleBtn.addEventListener('click', () => {
        if (!currentConfig.stones) {
            alert('Please choose a stone option first!');
            return;
        }
        showStep('step-4-style');
        if (!currentConfig.style) {
            const firstStyleRadio = document.querySelector('#step-4-style input[name="style"]');
            if (firstStyleRadio) {
                firstStyleRadio.checked = true;
                currentConfig.style = firstStyleRadio.value;
                updatePrice();
                updateGrillzPreview();
            }
        } else {
                updateGrillzPreview();
        }
    });
    prevFromStyleBtn.addEventListener('click', () => {
        showStep('step-3-stones');
        currentConfig.style = null;
        document.querySelectorAll('input[name="style"]').forEach(radio => radio.checked = false);
        updatePrice();
        updateGrillzPreview();
    });

    addToCartFinalBtn.addEventListener('click', () => {
        if (!currentConfig.style) {
            alert('Please choose a style first!');
            return;
        }

        const designId = Date.now();

        const itemSpecificConfig = {
            teeth: Array.from(selectedTeeth),
            material: currentConfig.material,
            stones: currentConfig.stones,
            style: currentConfig.style
        };

        const finalPreviewImage = (() => {
            if (currentConfig.style && stylePreviewImages[currentConfig.style]) {
                return stylePreviewImages[currentConfig.style];
            } else if (currentConfig.stones && stonePreviewImages[currentConfig.stones]) {
                return stonePreviewImages[currentConfig.stones];
            } else if (currentConfig.material && materialPreviewImages[currentConfig.material]) {
                return materialPreviewImages[currentConfig.material];
            }
            return materialPreviewImages.default;
        })();


        const designSummary = {
            id: designId,
            teeth: Array.from(selectedTeeth).sort((a, b) => {
                const getOrder = (id) => {
                    const side = id[0];
                    const num = parseInt(id[1]);
                    const isBottom = id.endsWith('B');
                    let order = 0;
                    if (side === 'R') { order = 3 - num; }
                    else if (side === 'L') { order = 2 + num; }
                    return isBottom ? order + 10 : order;
                };
                return getOrder(a) - getOrder(b);
            }).map(id => `Tooth ${id}`),
            material: materialNames[currentConfig.material],
            stones: stoneNames[currentConfig.stones],
            style: styleNames[currentConfig.style],
            price: calculateItemPrice(itemSpecificConfig),
            previewImageUrl: finalPreviewImage,
            isPreMade: false
        };

        addToCartAndResetConfigurator(designSummary);
        console.log('Design Added to Cart:', designSummary);
    });

    cartToggleBtn.addEventListener('click', openCartPopup);
    closeCartBtn.addEventListener('click', closeCartPopup);
    clearCartBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear your entire cart?')) {
            clearAllCartItems();
        }
    });

    cartItemsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('cart-item-remove')) {
            const indexToRemove = parseInt(e.target.dataset.index);
            removeItemFromCart(indexToRemove);
        }
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty. Please add items before checking out.');
            return;
        }
        alert('Proceeding to checkout with ' + cart.length + ' item(s)! (This is a placeholder action)');
    });

    itemDetailModalCloseBtn.addEventListener('click', closeItemDetailModal);
    itemDetailModalOverlay.addEventListener('click', (e) => {
        if (e.target === itemDetailModalOverlay) {
            closeItemDetailModal();
        }
    });

    modalAddToCartBtn.addEventListener('click', () => {
        if (currentModalItem) {
            addPreMadeItemToCart(currentModalItem);
            closeItemDetailModal();
        }
    });


    let currentSlide = 0;

    function renderCarouselItems() {
        carouselTrack.innerHTML = '';
        featuredGrillzItems.forEach((item, index) => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('carousel-item');
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="carousel-item-img">
                <h3>${item.name}</h3>
                <p class="carousel-item-price">$${item.price.toFixed(2)}</p>
                <button class="btn btn-primary btn-small add-to-cart-carousel" data-item-index="${index}">Add to Cart</button>
            `;
            carouselTrack.appendChild(itemElement);

            itemElement.classList.add('animate-on-scroll');
            observer.observe(itemElement);

            itemElement.addEventListener('click', (e) => {
                if (e.target.classList.contains('add-to-cart-carousel')) {
                    const itemIndex = parseInt(e.target.dataset.itemIndex);
                    const selectedItem = featuredGrillzItems[itemIndex];
                    addPreMadeItemToCart(selectedItem);
                    e.stopPropagation();
                    return;
                }
                const clickedItemIndex = index;
                openItemDetailModal(featuredGrillzItems[clickedItemIndex]);
            });
        });

        updateCarouselNavigation();
    }

    function updateCarouselPosition() {
        const itemElement = carouselTrack.children[0];
        if (!itemElement) return;

        const itemWidth = itemElement.offsetWidth +
                          parseFloat(getComputedStyle(itemElement).marginLeft) +
                          parseFloat(getComputedStyle(itemElement).marginRight);

        const translateX = -currentSlide * itemWidth;
        carouselTrack.style.transform = `translateX(${translateX}px)`;
        updateCarouselNavigation();
    }

    function updateCarouselNavigation() {
        carouselPrevBtn.disabled = currentSlide === 0;
        carouselPrevBtn.style.opacity = currentSlide === 0 ? '0.5' : '1';
        carouselPrevBtn.style.cursor = currentSlide === 0 ? 'not-allowed' : 'pointer';

        const totalItems = featuredGrillzItems.length;
        const carouselTrackContainerWidth = carouselTrack.parentElement.offsetWidth;
        const itemElement = carouselTrack.children[0];

        if (!itemElement) {
            carouselNextBtn.disabled = true;
            carouselNextBtn.style.opacity = '0.5';
            carouselNextBtn.style.cursor = 'not-allowed';
            return;
        }

        const itemWidthWithMargin = itemElement.offsetWidth +
                                     parseFloat(getComputedStyle(itemElement).marginLeft) +
                                     parseFloat(getComputedStyle(itemElement).marginRight);

        const visibleItemsCount = Math.floor(carouselTrackContainerWidth / itemWidthWithMargin);

        carouselNextBtn.disabled = (currentSlide + visibleItemsCount) >= totalItems;
        carouselNextBtn.style.opacity = (currentSlide + visibleItemsCount) >= totalItems ? '0.5' : '1';
        carouselNextBtn.style.cursor = (currentSlide + visibleItemsCount) >= totalItems ? 'not-allowed' : 'pointer';
    }


    carouselPrevBtn.addEventListener('click', () => {
        if (currentSlide > 0) {
            currentSlide--;
            updateCarouselPosition();
        }
    });

    carouselNextBtn.addEventListener('click', () => {
        const totalItems = featuredGrillzItems.length;
        const carouselTrackContainerWidth = carouselTrack.parentElement.offsetWidth;
        const itemElement = carouselTrack.children[0];

        if (!itemElement) return;

        const itemWidthWithMargin = itemElement.offsetWidth +
                                     parseFloat(getComputedStyle(itemElement).marginLeft) +
                                     parseFloat(getComputedStyle(itemElement).marginRight);

        const visibleItemsCount = Math.floor(carouselTrackContainerWidth / itemWidthWithMargin);

        if ((currentSlide + visibleItemsCount) < totalItems) {
            currentSlide++;
            updateCarouselPosition();
        }
    });

    window.addEventListener('resize', () => {
        currentSlide = 0;
        updateCarouselPosition();
    });


    const animateOnScrollElements = document.querySelectorAll(
        '#the-art-of-grillz, #showcase-gallery, #featured-grillz-carousel, #how-it-works, ' +
        '.art-item, .step-item, ' +
        '.gallery-grid .gallery-item'
    );

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateOnScrollElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });

    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.classList.add('animate-on-scroll');
        setTimeout(() => {
            heroContent.classList.add('is-revealed');
        }, 300);
    }

    if (window.location.hash === '#configurator') {
        configuratorSection.classList.remove('hidden');
        setTimeout(() => {
            configuratorSection.classList.add('animate-on-scroll');
            configuratorSection.classList.add('is-revealed');
        }, 50);
        initializeToothBoxes();
        showStep('step-1-teeth');
        updateConfiguratorUI();
        configuratorSection.scrollIntoView({ behavior: 'instant' });
    } else {
        configuratorSection.classList.add('hidden');
        configuratorSection.classList.remove('is-revealed');
        configuratorSection.classList.remove('animate-on-scroll');
        updateConfiguratorUI();
    }

    updateCartDisplay();
    renderCarouselItems();
});