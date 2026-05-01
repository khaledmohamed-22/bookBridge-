<template>
  <nav class="navbar navbar-expand-lg navbar-dark sticky-top site-nav">
    <div class="container py-2">
      <a
        class="navbar-brand brand-mark d-flex align-items-center gap-2"
        href="#top"
      >
        <span class="brand-logo">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <defs>
              <linearGradient
                id="brandGrad"
                x1="0%"
                x2="100%"
                y1="0%"
                y2="100%"
              >
                <stop offset="0%" stop-color="#8b5cf6" />
                <stop offset="100%" stop-color="#f59e0b" />
              </linearGradient>
            </defs>
            <path
              d="M10 31c6-10 22-10 28 0"
              fill="none"
              stroke="url(#brandGrad)"
              stroke-width="3.5"
              stroke-linecap="round"
            />
            <path
              d="M12 31h24"
              fill="none"
              stroke="url(#brandGrad)"
              stroke-width="3.5"
              stroke-linecap="round"
            />
            <path
              d="M13 15h22"
              fill="none"
              stroke="url(#brandGrad)"
              stroke-width="3.5"
              stroke-linecap="round"
            />
            <path
              d="M16 15v16M32 15v16"
              fill="none"
              stroke="url(#brandGrad)"
              stroke-width="3.5"
              stroke-linecap="round"
            />
          </svg>
        </span>
        <span>
          <span class="d-block brand-title">BookBridge</span>
        </span>
      </a>

      <button
        class="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navMenu"
        aria-controls="navMenu"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navMenu">
        <ul
          class="navbar-nav ms-auto align-items-lg-center gap-lg-2 mt-3 mt-lg-0"
        >
          <li class="nav-item">
            <a class="nav-link" href="#benefits">Benefits</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#workflow">Workflow</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#pricing">Pricing</a>
          </li>
          <li class="nav-item"><a class="nav-link" href="#faq">FAQ</a></li>
          <li class="nav-item ms-lg-2">
            <a class="btn btn-glow btn-sm px-4" href="#pricing"
              >Subscribe now</a
            >
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
<script>
function mounted(){
  window.addEventListener("scroll", () => {
    const nav = document.querySelector(".site-nav");
    if (window.scrollY > 50) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  });
}
mounted()
</script>
