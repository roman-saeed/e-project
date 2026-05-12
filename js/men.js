let product=[
    {description:"Dark grey with contrast stitching and silver bar accent.",
        price:"3000",id:1,
        img:"image/a1.jpg"},
    {description:"Soft-textured tan finish with a metallic 'B' emblem.",
        price:"1500",id:2,
        img:"image/a2.jpg"},
    {description:"Chestnut brown with geometric stitching.",
        price:"2000",id:3,
        img:"image/a3.jpg"},
    {description:"Polished wood-grain texture with horizontal ribbing.",
        price:"1999",id:4,
        img:"image/a4.jpg"},
    {description:"Smooth brown matte finish with triple-line stitching.",
        price:"1600",id:5,
        img:"image/a5.jpg"},
    {description:"Diamond-grid embossed pattern with a triangular emblem.",
        price:"2200",id:6,
        img:"image/a6.jpg"},
    {description:"Geometric patterns and a silver rectangle detail.",
        price:"1200",id:7,
        img:"image/a7.jpg"},
    {description:"Sueded texture with white chevron stitching and a 'B' emblem.",
        price:"2000",id:8,
        img:"image/a8.jpg"},
    {description:"Grained leather, v-shaped stitching, and blue bar accents.",
        price:"1300",id:9,
        img:"image/a9.jpg"},
    {description:"Textured grey body with a smooth black spine and silver branding.",
        price:"1350",id:10,
        img:"image/a10.jpg"},
    {description:"Grey micro-woven panel paired with a solid black base.",
        price:"1650",id:11,
        img:"image/a11.jpg"},
    {description:"Smooth black finish with a central teal stripe and white logo.",
        price:"1850",id:12,
        img:"image/a12.jpg"},
    {description:"Pebbled texture featuring a small golden lion head emblem.",
        price:"1400",id:13,
        img:"image/a13.jpg"},
    {description:"Cross-hatch texture with a shield-shaped silver crest.",
        price:"1999",id:14,
        img:"image/a14.jpg"},
    {description:"Deep brown pebbled finish with a silver L-shaped corner accent.",
        price:"2000",id:15,
        img:"image/a15.jpg"},
    ];
let parent=document.getElementById("men_card");
product.forEach(product=>{
    parent.innerHTML+=`
    <div class="child">
    <img src="${product.img}">
    <p>${product.description}</p>
    <h4>Rs ${product.price}</h4>
            <div>
            <a href="menDetailPage.html?id=${product.id}"><button>Details</button></a>
            <a href="NexTag Document.docx" download><button>Download</button></a>
            </div>
    </div>`
});
