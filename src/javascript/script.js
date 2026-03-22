document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // MENU MOBILE
    // =========================
    const mobileBtn = document.getElementById("mobile_btn");
    const mobileMenu = document.getElementById("mobile_menu");

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("active");
        });
    }

    // =========================
    // NAVBAR SCROLL
    // =========================
    window.addEventListener("scroll", () => {
        const nav = document.getElementById("navbar");
        if (nav) {
            nav.classList.toggle("scrolled", window.scrollY > 50);
        }
    });

    // =========================
    // PRODUTOS (SNEAKERS)
    // =========================
    const products = [
        {
            name: "Adidas Campus Pro",
            price: "R$ 650,00",
            description: "Versão premium com mais conforto.",
            variations: [
                {
                    color: "#238859",
                    images: [
                        "src/imgtenis/campusgreen/IMG_8607.WEBP",
                        "src/imgtenis/campusgreen/IMG_8608.WEBP",
                        "src/imgtenis/campusgreen/IMG_8609.WEBP",
                        "src/imgtenis/campusgreen/IMG_8610.WEBP"
                    ]
                },
                {
                    color: "#888",
                    images: [
                        "src/imgtenis/campusgray/IMG_8615.WEBP",
                        "src/imgtenis/campusgray/IMG_8616.WEBP",
                        "src/imgtenis/campusgray/IMG_8617.WEBP",
                        "src/imgtenis/campusgray/IMG_8618.WEBP"
                    ]
                },
                {
                    color: "#951b1b",
                    images: [
                        "src/imgtenis/campusred/IMG_8620.WEBP",
                        "src/imgtenis/campusred/IMG_8621.WEBP",
                        "src/imgtenis/campusred/IMG_8622.WEBP",
                        "src/imgtenis/campusred/IMG_8623.WEBP"
                    ]
                },
                {
                    color: "#0b0a0a",
                    images: [
                        "src/imgtenis/campusblack/IMG_8611.WEBP",
                        "src/imgtenis/campusblack/IMG_8612.WEBP",
                        "src/imgtenis/campusblack/IMG_8613.WEBP",
                        "src/imgtenis/campusblack/IMG_8614.WEBP"
                    ]
                }
            ]
        },
        {
            name: "Adidas Adizero",
            price: "R$ 650,00",
            description: "Versão premium com mais conforto.",
            variations: [
                {
                    color: "#00c3ff",
                    images: [
                        "src/imgtenis/adizeroazul/lateral.png",
                        "src/imgtenis/adizeroazul/diagonal.png",
                        "src/imgtenis/adizeroazul/superior.WEBP",
                        "src/imgtenis/adizeroazul/inferior.WEBP"
                    ]
                },
                {
                    color: "#0f0e0e",
                    images: [
                        "src/imgtenis/adizeropreto/lateral.png",
                        "src/imgtenis/adizeropreto/diagonal.png",
                        "src/imgtenis/adizeropreto/superior.webp",
                        "src/imgtenis/adizeropreto/inferior.webp"
                    ]
                },
                {
                    color: "#8cf700",
                    images: [
                        "src/imgtenis/adizeroverde/lateral.png",
                        "src/imgtenis/adizeroverde/diagonal.png",
                        "src/imgtenis/adizeroverde/superior.webp",
                        "src/imgtenis/adizeroverde/inferior.webp"
                    ]
                },
                {
                    color: "#e9e9e9",
                    images: [
                        "src/imgtenis/adizerobranco/lateral.png",
                        "src/imgtenis/adizerobranco/diagonal.png",
                        "src/imgtenis/adizerobranco/superior.webp",
                        "src/imgtenis/adizerobranco/inferior.webp"
                    ]
                }
            ]
        },
        {
            name: "Adidas Samba",
            price: "R$ 650,00",
            description: "Versão premium com mais conforto.",
            variations: [
                {
                    color: "#e3e3e3",
                    images: [
                        "src/imgtenis/samba/lateral.png",
                        "src/imgtenis/samba/diagonal.png",
                        "src/imgtenis/samba/superior.webp",
                        "src/imgtenis/samba/inferior.webp"
                    ]
                },
                {
                    color: "#000000",
                    images: [
                        "src/imgtenis/sambapreto/lateral.png",
                        "src/imgtenis/sambapreto/diagonal.png",
                        "src/imgtenis/sambapreto/superior.webp",
                        "src/imgtenis/sambapreto/inferior.webp"
                    ]
                }
            ]
        },{
            name: "Adidas Yeezy 700",
            price: "R$ 650,00",
            description: "Versão premium com mais conforto.",
            variations: [
                {
                    color: "#acb7b2",
                    images: [
                        "src/imgtenis/yeezy700/lateral.png",
                        "src/imgtenis/yeezy700/diagonal.png",
                        "src/imgtenis/yeezy700/superior.png",
                        "src/imgtenis/yeezy700/inferior.png"
                    ]
                },
                {
                    color: "#ffffff",
                    images: [
                        "src/imgtenis/yeezy700branco/lateral.png",
                        "src/imgtenis/yeezy700branco/diagonal.png",
                        "src/imgtenis/yeezy700branco/traseira.png",
                        "src/imgtenis/yeezy700branco/inferior.png"
                    ]
                }

            ]
        },
        {
            name: "Nike Dunk",
            price: "R$ 650,00",
            description: "Versão premium com mais conforto.",
            variations: [
                {
                    color: "#00ff88",
                    images: [
                        "src/imgtenis/campusgreen/IMG_8607.WEBP",
                        "src/imgtenis/campusgreen/IMG_8608.WEBP",
                        "src/imgtenis/campusgreen/IMG_8609.WEBP",
                        "src/imgtenis/campusgreen/IMG_8610.WEBP"
                    ]
                },
                {
                    color: "#888",
                    images: [
                        "src/imgtenis/campusgray/IMG_8615.WEBP",
                        "src/imgtenis/campusgray/IMG_8616.WEBP",
                        "src/imgtenis/campusgray/IMG_8617.WEBP",
                        "src/imgtenis/campusgray/IMG_8618.WEBP"
                    ]
                },
                {
                    color: "#951b1b",
                    images: [
                        "src/imgtenis/campusred/IMG_8620.WEBP",
                        "src/imgtenis/campusred/IMG_8621.WEBP",
                        "src/imgtenis/campusred/IMG_8622.WEBP",
                        "src/imgtenis/campusred/IMG_8623.WEBP"
                    ]
                }
            ]
        },
        {
            name: "Adidas Campus Pro",
            price: "R$ 650,00",
            description: "Versão premium com mais conforto.",
            variations: [
                {
                    color: "#00ff88",
                    images: [
                        "src/imgtenis/campusgreen/IMG_8607.WEBP",
                        "src/imgtenis/campusgreen/IMG_8608.WEBP",
                        "src/imgtenis/campusgreen/IMG_8609.WEBP",
                        "src/imgtenis/campusgreen/IMG_8610.WEBP"
                    ]
                },
                {
                    color: "#888",
                    images: [
                        "src/imgtenis/campusgray/IMG_8615.WEBP",
                        "src/imgtenis/campusgray/IMG_8616.WEBP",
                        "src/imgtenis/campusgray/IMG_8617.WEBP",
                        "src/imgtenis/campusgray/IMG_8618.WEBP"
                    ]
                },
                {
                    color: "#951b1b",
                    images: [
                        "src/imgtenis/campusred/IMG_8620.WEBP",
                        "src/imgtenis/campusred/IMG_8621.WEBP",
                        "src/imgtenis/campusred/IMG_8622.WEBP",
                        "src/imgtenis/campusred/IMG_8623.WEBP"
                    ]
                }
            ]
        },
        {
            name: "Adidas Campus Pro",
            price: "R$ 650,00",
            description: "Versão premium com mais conforto.",
            variations: [
                {
                    color: "#00ff88",
                    images: [
                        "src/imgtenis/campusgreen/IMG_8607.WEBP",
                        "src/imgtenis/campusgreen/IMG_8608.WEBP",
                        "src/imgtenis/campusgreen/IMG_8609.WEBP",
                        "src/imgtenis/campusgreen/IMG_8610.WEBP"
                    ]
                },
                {
                    color: "#888",
                    images: [
                        "src/imgtenis/campusgray/IMG_8615.WEBP",
                        "src/imgtenis/campusgray/IMG_8616.WEBP",
                        "src/imgtenis/campusgray/IMG_8617.WEBP",
                        "src/imgtenis/campusgray/IMG_8618.WEBP"
                    ]
                },
                {
                    color: "#951b1b",
                    images: [
                        "src/imgtenis/campusred/IMG_8620.WEBP",
                        "src/imgtenis/campusred/IMG_8621.WEBP",
                        "src/imgtenis/campusred/IMG_8622.WEBP",
                        "src/imgtenis/campusred/IMG_8623.WEBP"
                    ]
                }
            ]
        },{
            name: "Adidas Campus Pro",
            price: "R$ 650,00",
            description: "Versão premium com mais conforto.",
            variations: [
                {
                    color: "#00ff88",
                    images: [
                        "src/imgtenis/campusgreen/IMG_8607.WEBP",
                        "src/imgtenis/campusgreen/IMG_8608.WEBP",
                        "src/imgtenis/campusgreen/IMG_8609.WEBP",
                        "src/imgtenis/campusgreen/IMG_8610.WEBP"
                    ]
                },
                {
                    color: "#888",
                    images: [
                        "src/imgtenis/campusgray/IMG_8615.WEBP",
                        "src/imgtenis/campusgray/IMG_8616.WEBP",
                        "src/imgtenis/campusgray/IMG_8617.WEBP",
                        "src/imgtenis/campusgray/IMG_8618.WEBP"
                    ]
                },
                {
                    color: "#951b1b",
                    images: [
                        "src/imgtenis/campusred/IMG_8620.WEBP",
                        "src/imgtenis/campusred/IMG_8621.WEBP",
                        "src/imgtenis/campusred/IMG_8622.WEBP",
                        "src/imgtenis/campusred/IMG_8623.WEBP"
                    ]
                }
            ]
        }
    ];

    const container = document.getElementById("dishes");

    if (container) {
        products.forEach((product, index) => {

            const card = document.createElement("div");
            card.classList.add("dish");
            card.dataset.product = index; // 🔥 ESSENCIAL

            card.innerHTML = `

                <div class="image-container">
                    <button class="arrow left">‹</button>

                    <img src="${product.variations[0].images[0]}" class="dish-image main-img">

                    <button class="arrow right">›</button>
                </div>

                <div class="color-options">
                    ${product.variations.map((v, i) => `
                        <span class="color-dot ${i === 0 ? "active" : ""}" 
                        style="background:${v.color}" 
                        data-variation="${i}"></span>
                    `).join("")}
                </div>

                <h3 class="dish-title">${product.name}</h3>
                <p class="dish-description">${product.description}</p>

                <div class="dish-price">
                    <strong>${product.price}</strong>
                </div>
            `;

            container.appendChild(card);
        });
    }

    // =========================
    // INTERAÇÕES DOS CARDS
    // =========================
    document.querySelectorAll("#dishes .dish").forEach(card => {

    const productIndex = card.dataset.product;
    const product = products[productIndex];

        let currentVariation = 0;
        let currentImage = 0;

        const img = card.querySelector(".main-img");
        const left = card.querySelector(".arrow.left");
        const right = card.querySelector(".arrow.right");
        const dots = card.querySelectorAll(".color-dot");

        function updateImage() {
            img.src = product.variations[currentVariation].images[currentImage];
        }

        // SETA DIREITA
        right.addEventListener("click", () => {
            const images = product.variations[currentVariation].images;
            currentImage = (currentImage + 1) % images.length;
            updateImage();
        });

        // SETA ESQUERDA
        left.addEventListener("click", () => {
            const images = product.variations[currentVariation].images;
            currentImage = (currentImage - 1 + images.length) % images.length;
            updateImage();
        });

        // TROCAR COR
        dots.forEach((dot, i) => {
            dot.addEventListener("click", () => {

                currentVariation = i;
                currentImage = 0;

                dots.forEach(d => d.classList.remove("active"));
                dot.classList.add("active");

                updateImage();
            });
        });

    });

    // =========================
    // ROUPAS
    // =========================
    const clothes = [
        {
            name: "Camiseta Oversized",
            price: "R$ 120,00",
            description: "Estilo streetwear premium.",
            images: ["https://via.placeholder.com/300"]
        }
    ];

    const clothesContainer = document.getElementById("clothes-container");

    if (clothesContainer) {
        clothes.forEach(item => {
            const card = document.createElement("div");
            card.classList.add("dish");

            card.innerHTML = `
                <img src="${item.images[0]}" class="dish-image">
                <h3 class="dish-title">${item.name}</h3>
                <p class="dish-description">${item.description}</p>
                <div class="dish-price">
                    <strong>${item.price}</strong>
                </div>
            `;

            clothesContainer.appendChild(card);
        });
    }

    // =========================
    // ACESSÓRIOS
    // =========================
    const accessories = [
        {
            name: "Boné Street",
            price: "R$ 120,00",
            description: "Boné urbano.",
            images: ["src/imgacessorios/bone1.png"]
        }
    ];

    const accessoriesContainer = document.getElementById("accessories-container");

    if (accessoriesContainer) {
        accessories.forEach(item => {
            const card = document.createElement("div");
            card.classList.add("dish");

            card.innerHTML = `
                <img src="${item.images[0]}" class="dish-image">
                <h3 class="dish-title">${item.name}</h3>
                <p class="dish-description">${item.description}</p>
                <div class="dish-price">
                    <strong>${item.price}</strong>
                </div>
            `;

            accessoriesContainer.appendChild(card);
        });
    }

});