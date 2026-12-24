// Shared navbar + footer for all Baeshake pages
(function () {
  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  function active(files) {
    return files.indexOf(page) > -1 ? ' class="active" aria-current="page"' : "";
  }
  var orderActive = (page === "menu.html" || page === "how-to-order.html") ? " active" : "";

  // Load fonts once
  if (!document.querySelector('link[href*="Playfair+Display"]')) {
    var f = document.createElement("link");
    f.rel = "stylesheet";
    f.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Poppins:wght@400;500;600&display=swap";
    document.head.appendChild(f);
  }

  var VARS = ":host{display:block;--bg-cream:#fcf9f5;--bg-white:#ffffff;--accent:#c84b31;--accent-hover:#a73a23;--ink-dark:#23201e;--border-soft:#ead8d3;--shadow-soft:0 10px 28px rgba(35,32,30,.06);font-family:'Poppins',Verdana,Arial,sans-serif;font-size:16px;line-height:1.6}*{box-sizing:border-box}";

  /* ===== NAVBAR ===== */
  class BaeshakeNav extends HTMLElement {
    connectedCallback() {
      var root = this.attachShadow({ mode: "open" });
      root.innerHTML =
        "<style>" + VARS +
        ":host{position:sticky;top:0;z-index:50}" +
        "header{background:var(--bg-white);border-bottom:1px solid var(--border-soft)}" +
        "nav{display:flex;flex-wrap:wrap;align-items:center;width:min(1100px,96%);margin:0 auto}" +
        "nav a,.dropbtn{display:block;padding:10px 18px;margin:8px 2px;border:0;border-radius:999px;background:none;font:inherit;color:var(--ink-dark);text-decoration:none;cursor:pointer}" +
        "a.logo{margin:0 auto 0 0;padding:10px 0;border-radius:0;font-family:Georgia,'Times New Roman',serif;font-size:1.5rem;font-weight:bold}" +
        "a.logo span{color:var(--accent)}" +
        "a.logo:hover{background:none}" +
        "nav a:hover,.dropbtn:hover,.dropdown:hover .dropbtn{background:var(--bg-cream);color:var(--accent-hover)}" +
        "a.active,.dropbtn.active{background:var(--accent);color:#fff}" +
        "a.active:hover,.dropbtn.active:hover{background:var(--accent-hover);color:#fff}" +
        ".dropdown{position:relative}" +
        ".dropdown-content{display:none;position:absolute;left:0;top:100%;min-width:190px;background:var(--bg-white);border:1px solid var(--border-soft);border-radius:14px;overflow:hidden;box-shadow:var(--shadow-soft)}" +
        ".dropdown-content a{margin:0;padding:12px 18px;border-radius:0}" +
        ".dropdown:hover .dropdown-content,.dropdown.show .dropdown-content{display:block}" +
        ".icon{display:none;background:none;border:1px solid var(--border-soft);border-radius:6px;font-size:22px;padding:4px 12px;margin:8px 0;cursor:pointer;color:var(--ink-dark)}" +
        ".skip{position:absolute;left:-999px;top:0;background:var(--accent);color:#fff;padding:10px 16px}" +
        ".skip:focus{left:0}" +
        "a:focus-visible,button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}" +
        "@media(max-width:700px){" +
        "nav>a:not(.logo):not(.skip),nav>.dropdown{display:none}" +
        ".icon{display:block}" +
        "nav.responsive>a:not(.logo):not(.skip),nav.responsive>.dropdown{display:block;width:100%}" +
        "nav.responsive>a,nav.responsive .dropbtn{text-align:left;width:100%;border-radius:12px;margin:4px 0}" +
        ".dropdown:hover .dropdown-content{display:none}" +
        ".dropdown.show .dropdown-content{display:block}" +
        ".dropdown-content{position:static;border:0;box-shadow:none;border-radius:0;background:var(--bg-cream)}" +
        ".dropdown-content a{padding-left:32px}}" +
        "</style>" +
        '<header><nav id="nav" aria-label="Main navigation">' +
        '<a class="skip" href="#" id="skip">Skip to main content</a>' +
        '<a href="index.html" class="logo" aria-label="Baeshake Cafe, home">Bae<span>shake</span></a>' +
        '<button type="button" class="icon" id="menuBtn" aria-label="Toggle menu" aria-expanded="false">&#9776;</button>' +
        '<a href="index.html"' + active(["index.html", ""]) + ">Home</a>" +
        '<a href="about.html"' + active(["about.html"]) + ">About</a>" +
        '<div class="dropdown" id="drop">' +
        '<button type="button" class="dropbtn' + orderActive + '" id="orderBtn" aria-expanded="false" aria-haspopup="true">Order &#9662;</button>' +
        '<div class="dropdown-content">' +
        '<a href="digitalmenu.html"' + active(["digitalmenu.html"]) + ">Digital Menu</a>" +
        '<a href="order.html"' + active(["order.html"]) + ">How to Order</a>" +
        "</div></div>" +
        '<a href="promotions.html"' + active(["promotions.html"]) + ">Promotions</a>" +
        '<a href="contact.html"' + active(["contact.html"]) + ">Contact Us</a>" +
        "</nav></header>";

      var nav = root.getElementById("nav");
      var menuBtn = root.getElementById("menuBtn");
      var drop = root.getElementById("drop");
      var orderBtn = root.getElementById("orderBtn");

      menuBtn.addEventListener("click", function () {
        var open = nav.classList.toggle("responsive");
        menuBtn.setAttribute("aria-expanded", open);
      });
      orderBtn.addEventListener("click", function () {
        var open = drop.classList.toggle("show");
        orderBtn.setAttribute("aria-expanded", open);
      });
      document.addEventListener("click", function (e) {
        if (e.composedPath().indexOf(drop) === -1) {
          drop.classList.remove("show");
          orderBtn.setAttribute("aria-expanded", "false");
        }
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && drop.classList.contains("show")) {
          drop.classList.remove("show");
          orderBtn.setAttribute("aria-expanded", "false");
          orderBtn.focus();
        }
      });
      root.getElementById("skip").addEventListener("click", function (e) {
        e.preventDefault();
        var m = document.querySelector("main");
        if (m) { m.setAttribute("tabindex", "-1"); m.focus(); }
      });
    }
  }

  /* ===== FOOTER ===== */
  class BaeshakeFooter extends HTMLElement {
    connectedCallback() {
      var root = this.attachShadow({ mode: "open" });
      root.innerHTML =
        "<style>" + VARS +
        "footer{background:var(--ink-dark);color:#f3ece8;padding:44px 0 20px}" +
        "a{color:#f3ece8}a:hover{color:#fff}" +
        ".wrap{width:min(1100px,92%);margin:0 auto}" +
        ".grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:28px}" +
        "h2{font-family:Georgia,'Times New Roman',serif;font-size:1.1rem;color:#fff;margin:0 0 10px}" +
        "p{margin:0 0 14px}ul{list-style:none;padding:0;margin:0}li{margin-bottom:6px}" +
        ".note{border-top:1px solid #4a4440;margin-top:28px;padding-top:14px;font-size:14px;color:#cfc6c1}" +
        ".note p{margin:0 0 4px}" +
        "a:focus-visible{outline:3px solid #fff;outline-offset:2px}" +
        "</style>" +
        '<footer><div class="wrap"><div class="grid">' +
        "<div><h2>Baeshake Cafe Sungai Petani</h2><p>Halal Korean café serving comfort food and desserts.<br>18, Jalan Dewa, Taman Pekan Baru, 08000 Sungai Petani, Kedah.</p></div>" +
        '<div><h2>Explore</h2><ul>' +
        '<li><a href="index.html">Home</a></li>' +
        '<li><a href="about.html">About</a></li>' +
        '<li><a href="digitalmenu.html">Digital Menu</a></li>' +
        '<li><a href="order.html">How to Order</a></li>' +
        '<li><a href="promotions.html">Promotions</a></li>' +
        '<li><a href="contact.html">Contact Us</a></li></ul></div>' +
        '<div><h2>Open daily</h2><p>12 pm – 10 pm</p>' +
        '<p><a href="https://www.instagram.com/baeshake.cafe/" target="_blank" rel="noopener">@baeshake.cafe on Instagram</a></p></div>' +
        "</div>" +
        '<div class="note"><p>IMD318 student group project. This is not the official Baeshake Cafe website.</p>' +
        '<p>Content is based on the public information at <a href="https://baeshake.com/" target="_blank" rel="noopener">baeshake.com</a>.</p></div>' +
        "</div></footer>";
    }
  }

  customElements.define("baeshake-nav", BaeshakeNav);
  customElements.define("baeshake-footer", BaeshakeFooter);

  /* ===== Swap old header/footer for the shared ones ===== */
  var oldHeader = document.querySelector("body > header");
  var newNav = document.createElement("baeshake-nav");
  if (oldHeader) { oldHeader.replaceWith(newNav); }
  else { document.body.insertBefore(newNav, document.body.firstChild); }

  var oldFooter = document.querySelector("body > footer");
  var newFooter = document.createElement("baeshake-footer");
  if (oldFooter) { oldFooter.replaceWith(newFooter); }
  else { document.body.appendChild(newFooter); }
})();