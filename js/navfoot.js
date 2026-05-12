const nav = document.getElementById('nav');

console.log(nav);

nav.innerHTML = `
        <img src="image/logoo.png" alt="">
        <ul class="links">
            <li><a href="index.html">Home</a></li>
             <li class="dropdown"><a href="">Collection
          <ul class="dropdown_menu">
            <li><a href="men.html">Men's Collection</a></li>
            <li><a href="women.html">Women's Collection</a></li>
          </ul>
        </a></li>
            <li><a href="contact_us.html">Contact Us</a></li>
            <li><a href="about_us.html">About Us</a></li>
        </ul>
        <div class="search">
            <input type="text" placeholder="Search" id="search">
             <button id="btn"><i class="fa-solid fa-magnifying-glass"></i></button>  
        </div>
       
`

let foot =document.getElementById("footer");
foot.innerHTML =`
<div class="footer-container">
        <div class="footer-box">
          <h2>Nextag</h2>
          <p>Timeless purses & wallets for everyday style.</p>
        </div>

        <div class="footer-box">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="index.html"><i class="fa-solid fa-house"></i> Home</a></li>
            <li><a href="#"></a></li>
            <li><a href="men.html"><i class="fa-solid fa-child"></i> Men</a></li>
            <li><a href="women.html"><i class="fa-solid fa-person"></i> Women</a></li>
          </ul>
        </div>
        <div class="footer-box">
          <h3>Customer Care</h3>
          <ul>
            <li><a href="contact us.html"><i class="fa-solid fa-envelope"></i> Contact Us</a></li>
            <li><a href="#"><i class="fa-solid fa-arrow-rotate-left"></i> Return Policy</a></li>
            <li><a href="#"><i class="fa-regular fa-circle-question"></i> FAQs</a></li>
          </ul>
        </div>

        <div class="footer-box">
          <h3>Follow Us</h3>
          <ul>
            <li><a href="#"><i class="fa-brands fa-instagram"></i> Instagram</a></li>
            <li><a href="#"><i class="fa-brands fa-facebook"></i> Facebook</a></li>
            <li><a href="#"><i class="fa-brands fa-square-twitter"></i> Twitter</li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© 2026 Nextag. Design By Roman Saeed.</p>
      </div>

`
const input = document.getElementById('search');
const button = document.getElementById('btn');

btn.addEventListener('click',()=>{
    const user = input.value;
    if(user.toLowerCase()=='men'){
        window.location.href='men.html'
    }
    else{
         window.location.href='women.html'
    }

});
input.value='';