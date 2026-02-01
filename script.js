document.addEventListener("DOMContentLoaded", () => {

    /* ================= NAVIGATION ================= */
    const buttons = document.querySelectorAll(".nav-links button");
    const experiments = document.querySelectorAll(".experiment");

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            experiments.forEach(exp => exp.classList.add("hidden"));
            document.getElementById(btn.dataset.exp).classList.remove("hidden");

            if (btn.dataset.exp === "exp2") renderProducts();
        });
    });

    /* ================= EXP 2.1 ================= */
    const textArea = document.getElementById("textArea");
    const counter = document.getElementById("counter");

    textArea.addEventListener("input", () => {
        const words = textArea.value.trim() === ""
            ? 0
            : textArea.value.trim().split(/\s+/).length;
        counter.textContent = `${words} / 150 Words`;
    });

    /* ================= EXP 2.2 ================= */
    const products = [
        { name: "Mobile", category: "electronics", price: 7000 },
        { name: "Laptop", category: "electronics", price: 45000 },
        { name: "T-Shirt", category: "clothing", price: 800 },
        { name: "Book", category: "books", price: 400 }
    ];

    document.getElementById("categoryFilter").addEventListener("change", renderProducts);
    document.getElementById("priceFilter").addEventListener("change", renderProducts);

    function renderProducts() {
        const cat = categoryFilter.value;
        const price = priceFilter.value;
        productContainer.innerHTML = "";

        products.forEach(p => {
            if (
                (cat === "all" || p.category === cat) &&
                (price === "all" ||
                    (price === "low" && p.price < 1000) ||
                    (price === "mid" && p.price >= 1000 && p.price <= 5000) ||
                    (price === "high" && p.price > 5000))
            ) {
                const div = document.createElement("div");
                div.textContent = `${p.name} - ₹${p.price}`;
                productContainer.appendChild(div);
            }
        });
    }

    /* ================= EXP 2.3 ================= */
    const canvas = document.getElementById("canvas");
    const colorPicker = document.getElementById("colorPicker");
    const undoBtn = document.getElementById("undoBtn");

    let drawing = false;
    let paths = [];
    let currentPath;

    canvas.addEventListener("mousedown", () => {
        drawing = true;
        currentPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        currentPath.setAttribute("stroke", colorPicker.value);
        currentPath.setAttribute("fill", "none");
        currentPath.setAttribute("stroke-width", "2");
        currentPath.setAttribute("d", "");
        canvas.appendChild(currentPath);
        paths.push(currentPath);
    });

    canvas.addEventListener("mousemove", e => {
        if (!drawing) return;
        const d = currentPath.getAttribute("d");
        currentPath.setAttribute("d", d + ` L${e.offsetX},${e.offsetY}`);
    });

    canvas.addEventListener("mouseup", () => drawing = false);

    undoBtn.addEventListener("click", () => {
        const last = paths.pop();
        if (last) canvas.removeChild(last);
    });

});
