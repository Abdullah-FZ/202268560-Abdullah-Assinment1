const qs = (s, r = document) => r.querySelector(s)

const setTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme)
  localStorage.setItem("theme", theme)
}

const getPreferredTheme = () => {
  const saved = localStorage.getItem("theme")
  if (saved === "light" || saved === "dark") return saved
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

const updateGreeting = () => {
  const el = qs("#greeting")
  if (!el) return
  const hour = new Date().getHours()
  const label = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
  el.textContent = label
}

const setupMenu = () => {
  const btn = qs("#menuBtn")
  const nav = qs("#siteNav")
  if (!btn || !nav) return

  const close = () => {
    document.body.classList.remove("nav-open")
    btn.setAttribute("aria-expanded", "false")
  }

  btn.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open")
    btn.setAttribute("aria-expanded", open ? "true" : "false")
  })

  nav.addEventListener("click", (e) => {
    const a = e.target.closest("a")
    if (!a) return
    close()
  })

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close()
  })
}

const setupThemeToggle = () => {
  const btn = qs("#themeBtn")
  if (!btn) return
  setTheme(getPreferredTheme())

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme")
    setTheme(current === "dark" ? "light" : "dark")
  })
}

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim())

const setupForm = () => {
  const form = qs("#contactForm")
  if (!form) return

  const name = qs("#name")
  const email = qs("#email")
  const message = qs("#message")
  const status = qs("#formStatus")
  const nameError = qs("#nameError")
  const emailError = qs("#emailError")
  const messageError = qs("#messageError")

  const clearErrors = () => {
    nameError.textContent = ""
    emailError.textContent = ""
    messageError.textContent = ""
    status.textContent = ""
  }

  const validate = () => {
    clearErrors()
    let ok = true

    if (!name.value.trim()) {
      nameError.textContent = "Please enter your name."
      ok = false
    }

    if (!email.value.trim()) {
      emailError.textContent = "Please enter your email."
      ok = false
    } else if (!isEmail(email.value)) {
      emailError.textContent = "Please enter a valid email address."
      ok = false
    }

    if (!message.value.trim()) {
      messageError.textContent = "Please enter a message."
      ok = false
    } else if (message.value.trim().length < 10) {
      messageError.textContent = "Message is a bit short. Add a little more detail."
      ok = false
    }

    return ok
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault()
    if (!validate()) return

    const preview = `Thanks, ${name.value.trim()}! Your message was received.`
    status.textContent = preview
    form.reset()
  })
}

const setupToTop = () => {
  const btn = qs("#toTopBtn")
  if (!btn) return

  const toggle = () => {
    const show = window.scrollY > 600
    btn.classList.toggle("show", show)
  }

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  })

  window.addEventListener("scroll", toggle, { passive: true })
  toggle()
}

const setYear = () => {
  const y = qs("#year")
  if (y) y.textContent = new Date().getFullYear()
}

updateGreeting()
setupMenu()
setupThemeToggle()
setupForm()
setupToTop()
setYear()
