# 🥑 NutriLens

> Your guide to choosing quality over quantity.

NutriLens is a web-based application designed to help users quickly understand the nutritional quality of food products. By "scanning" a product's nutrition label, users get a simple, color-coded score, a breakdown of key ingredients, and a suggestion for a healthier alternative.

This project is currently a functional demo built for a hackathon.

## ✨ Key Features

* **Simple UI:** A clean, mobile-first interface for easy navigation.
* **Health Score:** Get an instant, color-coded health score (Green, Orange, Red) for your product.
* **Key Takeaways:** See simple tags that highlight the good and bad (e.g., "High in Sugar", "Ultra-Processed").
* **Ingredient Analysis:** A simplified view of the ingredient list.
* **Healthier Swap:** Receive a practical, healthier alternative to the scanned product.

## 🚀 How to Use (Demo Mode)

This application is currently in **demo mode**. It does not analyze live images but instead recognizes two specific demo images to show its functionality.

1.  **Run the Project:** Open the `index.html` file in any modern web browser.
2.  **Click "Quick Scan":** Navigate to the scanner screen.
3.  **Upload a Demo Image:** Click "Choose Image" and upload one of the following two files:
    * `cerelac_kids.jpg`
    * `real_fruit_juice.jpg`
4.  **View Results:** The application will instantly display the analysis for the corresponding product.

## ⚠️ Current Limitations & Future Scope

This project is a high-fidelity prototype. The core logic is **hardcoded** for demo purposes.

* **No Real Image Processing:** The app **does not** actually scan or analyze the uploaded image. It simply checks the **filename** (`cerelac_kids.jpg` or `real_fruit_juice.jpg`) to decide which hardcoded data to display from `data.json`.
* **Pending Features:** True user upload functionality—which would involve technologies like **Optical Character Recognition (OCR)** to read nutrition labels—is **still pending** and would be the main goal for a full version. The "Personalize" feature is also a placeholder.

## 🛠️ Technologies Used

* **HTML5:** For the main structure and content.
* **CSS3:** For all styling, layout, and responsiveness.
* **JavaScript (ES6+):** For all application logic, including screen navigation, file handling, and dynamically loading data from JSON.

## 📂 Project Structure

The project relies on four key files to function:
/ ├── 📄 index.html (The main HTML file) ├── 📄 style.css (All styling for the application) ├── 📄 script.js (All JavaScript logic) └── 📄 data.json (A JSON file containing the product data for the demo)


## 🏃‍♂️ How to Run Locally

No complex setup is required.

1.  Ensure all four files (`index.html`, `style.css`, `script.js`, `data.json`) are in the same folder.
2.  Open the `index.html` file in your preferred web browser (like Chrome, Firefox, or Edge).