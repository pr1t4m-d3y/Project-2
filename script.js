document.addEventListener('DOMContentLoaded', () => {
    // --- Global Variables ---
    let productData = {};

    // --- Screen Elements ---
    const onboardingScreen = document.getElementById('onboarding-screen');
    const scannerScreen = document.getElementById('scanner-screen');
    const resultsScreen = document.getElementById('results-screen');

    // --- Button and Input Elements ---
    const quickScanBtn = document.getElementById('quick-scan-btn');
    const personalizeBtn = document.getElementById('personalize-btn');
    const backBtn = document.querySelector('.back-btn');
    const scanNewBtn = document.querySelector('.scan-new-btn');
    const fileUpload = document.getElementById('file-upload'); // The actual file input

    // --- Result Page Elements ---
    const scoreCircle = document.getElementById('score-circle');
    const scoreValue = document.getElementById('score-value');
    const productName = document.getElementById('product-name');
    const productCategory = document.getElementById('product-category');
    const takeawayTagsContainer = document.getElementById('takeaway-tags');
    const ingredientsList = document.getElementById('ingredients-list');
    const swapName = document.getElementById('swap-name');
    const swapDesc = document.getElementById('swap-desc');


    // --- Functions ---

    /**
     * Fetches product data from the JSON file.
     */
    async function loadProductData() {
        try {
            const response = await fetch('data.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            productData = await response.json();
            console.log("Product data loaded successfully.");
        } catch (error) {
            console.error("Could not load product data:", error);
            alert("Error: Could not load product data. Please make sure 'data.json' is present and correctly formatted.");
        }
    }

    /**
     * Hides all screens and shows the specified one.
     * @param {HTMLElement} screenToShow The screen element to make active.
     */
    function showScreen(screenToShow) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        screenToShow.classList.add('active');
    }

    /**
     * Populates the results screen with data for a specific product.
     * @param {string} productId The ID of the product to display.
     */
    function displayProductResults(productId) {
        const product = productData[productId];
        if (!product) {
            console.error(`Product with ID "${productId}" not found.`);
            // This can happen if data.json hasn't loaded yet or the ID is wrong
            alert(`Error: Product data for "${productId}" could not be found. Check 'data.json'.`);
            return;
        }

        // 1. Update Score Circle
        scoreValue.textContent = product.score;
        scoreCircle.className = 'score-circle'; // Reset classes
        scoreCircle.classList.add(product.score_color);

        // 2. Update Product Info
        productName.textContent = product.name;
        productCategory.textContent = product.category;

        // 3. Create and Inject Takeaway Tags
        takeawayTagsContainer.innerHTML = ''; // Clear old tags
        product.takeaways.forEach(tag => {
            const tagElement = document.createElement('span');
            tagElement.className = `tag ${tag.type}`;
            let iconClass = 'fa-solid fa-check';
            if (tag.type === 'red') iconClass = 'fa-solid fa-triangle-exclamation';
            if (tag.type === 'orange') iconClass = 'fa-solid fa-fire-flame-curved';
            tagElement.innerHTML = `<i class="${iconClass}"></i> ${tag.text}`;
            takeawayTagsContainer.appendChild(tagElement);
        });

        // 4. Update Ingredients and Swap Info
        ingredientsList.innerHTML = product.ingredients_html;
        swapName.textContent = product.swap.name;
        swapDesc.textContent = product.swap.description;

        // 5. Show the results screen
        showScreen(resultsScreen);
    }


    // --- Event Listeners ---

    quickScanBtn.addEventListener('click', () => showScreen(scannerScreen));
    personalizeBtn.addEventListener('click', () => {
        alert("Personalization feature coming soon! For now, let's scan a product.");
        showScreen(scannerScreen);
    });

    backBtn.addEventListener('click', () => showScreen(onboardingScreen));
    scanNewBtn.addEventListener('click', () => showScreen(onboardingScreen));

    // *** THIS IS THE UPDATED LOGIC ***
    fileUpload.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (!file) {
            return; // No file selected
        }

        console.log("File selected:", file.name);

        // Check for exact filenames
        if (file.name === 'cerelac_kids.jpg') {
            displayProductResults('cerelac_kids');
        } else if (file.name === 'real_fruit_juice.jpg') {
            displayProductResults('real_fruit_juice');
        } else {
            // Updated alert message
            alert("This is a demo. Please upload either `cerelac_kids.jpg` or `real_fruit_juice.jpg`.");
        }

        // Reset the file input so the user can upload the same file again
        event.target.value = null;
    });

    // --- Initial Load ---
    loadProductData();
    showScreen(onboardingScreen);
});