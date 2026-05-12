let product=[
    {description:"Sage green, dusty pink, and lilac panels with a gold U-shaped clasp and chain strap.",
        price:"3000",id:1,
        img:"image/61.jpg", category:"Gucci"},
        {description:"Structured mauve pink silhouette with a gold bar closure and gold chain crossbody strap",
        price:"2500",id:2,
        img:"image/62.jpg", category:"Dior"},
        {description:"Olive green textured leather with a circular gold turn-lock and matching chain-link strap.",
        price:"2000",id:3,
        img:"image/63.jpg", category:"Chanel"},
        {description:"Smooth pale pink structure with a gold square clasp and arched handle.",
        price:"5000",id:4,
        img:"image/64.jpg", category:"Gucci"},
        {description:"Pebbled black leather with tan piping and a kangaroo-motif tab.",
        price:"4000",id:5,
        img:"image/65.jpg", category:"Dior"},
        {description:"Grained beige finish with dark brown trim and a gold vertical latch.",
        price:"2999",id:6,
        img:"image/66.jpg", category:"Chanel"},
        {description:"Rectangular beige design with a gold cylinder clasp and chain-link strap.",
        price:"1999",id:7,
        img:"image/7.jpg", category:"Dior"},
        {description:"Pebbled off-white body with brown vertical trim and a gold slide lock.",
        price:"4999",id:8,
        img:"image/68.jpg", category:"Gucci"},
        {description:"Minimalist smooth beige silhouette with a rounded flap and matching long strap.",
        price:"5999",id:9,
        img:"image/6.jpg", category:"Dior"},
        {description:"Grained beige body with a rounded flap and dark brown leather tab.",
        price:"6000",id:10,
        img:"image/67.jpg", category:"Chanel"},
        {description:"Structured white and light blue flap bag with a silver turn-lock",
        price:"4000",id:11,
        img:"image/9.jpg", category:"Dior"},
        {description:"Elegant pale pink top-handle with a gold square clasp on a pedestal.",
        price:"4599",id:12,
        img:"image/32.jpg", category:"Chanel"},
        {description:"Structured off-white mini bag with a matching top handle and square hardware.",
        price:"6500",id:13,
        img:"image/34.jpg", category:"Gucci"},
        {description:"Taupe-brown handbag featuring a large gold ring clasp, paired with a matching envelope wallet.",
        price:"3500",id:14,
        img:"image/71.jpg", category:"Gucci"},
        {description:"Dark green and ivory color-blocked top-handle with a gold twist-lock and silk scarf detail.",
        price:"2999",id:15,
        img:"image/72.jpg", category:"Dior"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"4999",id:16,
        img:"image/73.jpg", category:"Chanel"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"5000",id:17,
        img:"image/74.jpg", category:"Gucci"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"3600",id:18,
        img:"image/75.jpg", category:"Gucci"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"3000",id:19,
        img:"image/76.jpg",category:"Dior"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"2000",id:20,
        img:"image/77.jpg",category:"Gucci"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"4800",id:21,
        img:"image/78.jpg", category:"Dior"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"4000",id:22,
        img:"image/90.jpg", category:"Chanel"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"5600",id:23,
        img:"image/91.jpg", category:"Gucci"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"3000",id:24,
        img:"image/92.jpg", category:"Dior"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"2000",id:25,
        img:"image/1.jpg", category:"Chanel"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"3000",id:26,
        img:"image/11.jpg", category:"Dior"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"4000",id:27,
        img:"image/12.jpg", category:"Gucci"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"5000",id:28,
        img:"image/69.jpg", category:"Dior"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"3000",id:29,
        img:"image/70.jpg", category:"Gucci"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"2000",id:30,
        img:"image/79.jpg", category:"Chanel"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"3000",id:31,
        img:"image/80.jpg", category:"Dior"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"2500",id:32,
        img:"image/81.jpg", category:"Gucci"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"1700",id:33,
        img:"image/82.jpg", category:"Dior"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"1500",id:34,
        img:"image/83.jpg", category:"Gucci"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"3000",id:35,
        img:"image/84.jpg",  category:"Dior"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"3000",id:36,
        img:"image/85.jpg", category:"Chanel"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"2500",id:37,
        img:"image/86.jpg", category:"Gucci"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"3500",id:38,
        img:"image/87.jpg", category:"Chanel"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"4000",id:39,
        img:"image/88.jpg", category:"Gucci"},
        {description:"simple & elegant bag perfect for daily use and casual style",
        price:"2500",id:40,
        img:"image/89.jpg", category:"Dior"}
];

const container = document.getElementById("women_card");

function renderData(data) {
    if (!container) return;
    container.innerHTML = "";
    data.forEach(product => {
        container.innerHTML += `
        <div class="card">
            <img src="${product.img}">
            <p>${product.description}</p>
            <h4>Rs ${product.price}</h4>
            <div>
            <a href="womenDetailPage.html?id=${product.id}"><button>Details</button></a>
            <a href="NexTag Document.docx" download><button>Download</button></a>
            </div>
        </div>`;
    });
};
renderData(product);

window.filterData = function(category) {
    const buttons = document.querySelectorAll('.filter_products .btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if(category === "All"){
        renderData(product);
    } else {
        const filteredProducts = product.filter(p => p.category === category);
        renderData(filteredProducts);
    }
};
