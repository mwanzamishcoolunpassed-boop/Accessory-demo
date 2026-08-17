const products = [
    {
        category: "Chargers",
        items: [
           
  {
    name: "CB Charger",
    image: "images/cb.jpg",
    price: 150,
    description: "Reliable fast charger for everyday use.",
    stock: 10
  },
  {
    name: "CW Charger",
    image: "images/CW.jpg",
    price: 150,
    description: "Reliable fast charger with a clean, compact design.",
    stock: 10
  },
  {
    name: "Dual USB Charger",
    image: "images/cbb.jpg",
    price: 180,
    description: "Compact dual-port USB wall charger for charging multiple devices.",
    stock: 10
  },
  {
    name: "USB-C to USB-C Cable",
    image: "images/cbn.jpg",
    price: 100,
    description: "Durable USB-C cable for fast and reliable charging.",
    stock: 12
  },
  {
    name: "USB-C Charger",
    image: "images/c3.jpg",
    price: 150,
    description: "Compact USB-C wall charger for everyday charging.",
    stock: 10
  },
  


            
            {
                name: "Universal Charger",
                image: "images/un.jpg",
                price: 120,
                description: "Compatible with multiple devices.",
                stock: 15
            }
        ]
    },

    
       {
  category: "Phones",
  items: [
    {
      name: "iPhone",
      image: "images/ip.jpg",
      price: 4500,
      description: "Stylish iPhone with a smooth display and reliable everyday performance.",
      stock: 3
    },
    {
      name: "Samsung Galaxy",
      image: "images/sg.jpg",
      price: 3500,
      description: "Modern Samsung Galaxy with a sharp camera system and smooth performance.",
      stock: 5
    },
    {
      name: "Samsung Galaxy S26 Ultra",
      image: "images/s26.jpg",
      price: 8500,
      description: "Premium Galaxy smartphone with a powerful camera system and high-end performance.",
      stock: 2
    },
    {
      name: "TECNO CAMON 50",
      image: "images/c50.jpg",
      price: 4500,
      description: "Camera-focused smartphone designed for clear photos and everyday performance.",
      stock: 4
    },
    {
      name: "OPPO Smartphone",
      image: "images/op.jpg",
      price: 3200,
      description: "Sleek OPPO smartphone with a modern design and dependable everyday features.",
      stock: 4
    }
  ]

    },
{
  category: "Powerbanks",
  items: [
    {
      name: "20,000mAh Powerbank",
      image: "images/p20.jpg",
      price: 450,
      description: "High-capacity powerbank with multiple charging ports for keeping your devices powered on the go.",
      stock: 8
    },
    {
      name: "20,000mAh Powerbank",
      image: "images/p21.jpg",
      price: 500,
      description: "Slim high-capacity powerbank with a digital display for convenient everyday charging.",
      stock: 8
    },
    {
      name: "Wireless Magnetic Powerbank",
      image: "images/p22.jpg",
      price: 650,
      description: "Compact magnetic powerbank designed for convenient wireless charging on compatible devices.",
      stock: 6
    },
    {
      name: "20,000mAh Fast-Charge Powerbank",
      image: "images/p23.jpg",
      price: 600,
      description: "Powerful high-capacity powerbank with fast-charging support for multiple devices.",
      stock: 7
    },
    {
      name: "10,000mAh Powerbank",
      image: "images/p24.jpg",
      price: 280,
      description: "Compact and lightweight powerbank for reliable everyday backup power.",
      stock: 12
    },
    {
      name: "20,000mAh Powerbank",
      image: "images/p25.jpg",
      price: 450,
      description: "Portable high-capacity powerbank with a convenient digital battery display.",
      stock: 10
    }
  ]
},
{
  category: "Pouches",
  items: [
    {
      name: "Silicone Phone Case",
      image: "images/pc1.jpg",
      price: 100,
      description: "Soft protective phone case with a comfortable grip and everyday protection.",
      stock: 15
    },
    {
      name: "Sports Design Phone Case",
      image: "images/pc2.jpg",
      price: 150,
      description: "Stylish sports-themed phone case for a bold and personalized look.",
      stock: 10
    },
    {
      name: "Graphic Phone Case",
      image: "images/pc3.jpg",
      price: 150,
      description: "Colorful graphic phone case that adds style while protecting your phone.",
      stock: 10
    },
    {
      name: "Nike Design Phone Case",
      image: "images/pc4.jpg",
      price: 150,
      description: "Sporty Nike-inspired design with a protective everyday finish.",
      stock: 8
    },
    {
      name: "MagSafe Phone Case",
      image: "images/pc5.jpg",
      price: 180,
      description: "Protective case with a built-in magnetic ring for compatible accessories.",
      stock: 8
    }
  ]
},
  {
  category: "AirPods",
  items: [
    {
      name: "AirPods Pro",
      image: "images/ap1.jpg",
      price: 500,
      description: "Premium wireless earbuds with a modern in-ear design and charging case.",
      stock: 4
    },
    {
      name: "Galaxy Buds",
      image: "images/ap2.jpg",
      price: 450,
      description: "Compact wireless earbuds with a comfortable fit and portable charging case.",
      stock: 6
    },
    {
      name: "AirPods",
      image: "images/ap3.jpg",
      price: 350,
      description: "Classic wireless earbuds with a sleek charging case for everyday listening.",
      stock: 7
    },
    {
      name: "Wireless Earbuds",
      image: "images/ap4.jpg",
      price: 300,
      description: "Affordable wireless earbuds with a compact case and convenient everyday use.",
      stock: 8
    }
  ]
},

    {
  category: "Stationery",
  items: [
    {
      name: "School Supplies Kit",
      image: "images/st1.jpg",
      price: 250,
      description: "Complete stationery kit with essential school supplies for everyday learning.",
      stock: 10
    },
    {
      name: "Office & School Essentials",
      image: "images/st2.jpg",
      price: 150,
      description: "Useful everyday essentials including pens, notes, rulers, scissors, tape and more.",
      stock: 15
    },
    {
      name: "Ring Binders",
      image: "images/st3.jpg",
      price: 80,
      description: "Durable ring binders for keeping notes, documents and schoolwork organized.",
      stock: 12
    }
  ]
}
];


const productContainer = document.getElementById("product-container");

products.forEach(category => {
  const categorySection = document.createElement("div");
  categorySection.className = "category-section";

  categorySection.innerHTML = `
    <h2>${category.category}</h2>

    <div class="category-content">
      ${category.items.map(item => `
        <article class="product-card">

          <img src="${item.image}" alt="${item.name}">

          <div class="product-info">
            <h3>${item.name}</h3>

            <p>${item.description}</p>

            <strong>K${item.price}</strong>

            <span>Stock: ${item.stock}</span>
          </div>

        </article>
      `).join("")}
    </div>
  `;

  productContainer.appendChild(categorySection);
});

const navButtons = document.querySelectorAll(".nav-circle");
const sections = document.querySelectorAll("section");

navButtons.forEach(button => {
  button.addEventListener("click", () => {

    
    sections.forEach(section => {
      section.style.display = "none";
    });

    
    const sectionId = button.dataset.section;
    document.getElementById(sectionId).style.display = "block";

    
    navButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
  });
});



document.querySelectorAll(".product-card").forEach((card, index) => {

  card.addEventListener("dblclick", () => {

    const product = products
      .flatMap(category => category.items)[index];

    const modal = document.createElement("div");

    modal.innerHTML = `
      <div class="inquiry-modal">
        <div class="inquiry-box">

          <div class="inquiry-icon">✦</div>

          <h2>Interested in ${product.name}?</h2>

          <p>
            You're one step away from getting more details.
          </p>

          <div class="inquiry-details">
            <span>💰 Price: <strong>K${product.price}</strong></span>
            <span>📦 Stock: <strong>${product.stock}</strong></span>
          </div>

          <p>
            Send an inquiry on WhatsApp to ask about availability,
            details, or placing an inquiry.
          </p>

          <div class="inquiry-actions">
            <button class="inquiry-cancel">
              Cancel
            </button>

            <button class="inquiry-confirm">
              Continue to WhatsApp
            </button>
          </div>

        </div>
      </div>
    `;

    document.body.appendChild(modal);


    /* CANCEL */

    modal.querySelector(".inquiry-cancel").onclick = () => {
      modal.remove();
    };


    /* CONTINUE TO WHATSAPP */

    modal.querySelector(".inquiry-confirm").onclick = () => {

      const message =
        `Hello, I would like to inquire about:\n\n` +
        `Product: ${product.name}\n` +
        `Price: K${product.price}\n` +
        `Stock: ${product.stock}\n` +
        `Description: ${product.description}`;

      const whatsappNumber = "260765416606";

      const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

      window.open(whatsappURL, "_blank");

      modal.remove();
    };

  });

});

const menuBar = document.querySelector(".menu-bar");
const businessInfo = document.querySelector(".business-info");

menuBar.addEventListener("click", () => {
  menuBar.classList.toggle("active");
  businessInfo.classList.toggle("active");
});
