require("dotenv").config()

const govukPrototypeKit = require("govuk-prototype-kit")
const router = govukPrototypeKit.requests.setupRouter()

const providerPortalData = require("./data/provider-portal-data")

const emptyLoginState = {
  errors: null,
  fieldErrors: {}
}

const requireAuth = (req, res, next) => {
  if (!req.session?.data?.auth?.isSignedIn) {
    return res.redirect("/login")
  }

  return next()
}

const applyReferralFilters = (referrals, filters) => {
  const q = String(filters.q || "").trim().toLowerCase()
  const status = String(filters.status || "").trim().toLowerCase()
  const service = String(filters.service || "").trim().toLowerCase()

  return referrals.filter((referral) => {
    const matchesQuery = !q || [
      referral.reference,
      referral.title,
      referral.veteranName,
      referral.location,
      referral.sharedBy,
      referral.summary
    ]
      .join(" ")
      .toLowerCase()
      .includes(q)

    const matchesStatus = !status || referral.status.toLowerCase() === status
    const matchesService = !service || referral.service.toLowerCase() === service

    return matchesQuery && matchesStatus && matchesService
  })
}

const getDashboardViewModel = (query) => {
  const filters = {
    q: query.q || "",
    status: query.status || "",
    service: query.service || ""
  }

  const referrals = applyReferralFilters(providerPortalData.referrals, filters)
  const fallbackReferral = referrals[0] || null
  const selectedReferralId = String(query.referral || (fallbackReferral ? fallbackReferral.id : ""))
  const selectedReferral = referrals.find((item) => item.id === selectedReferralId) || fallbackReferral

  return {
    filters,
    referrals,
    selectedReferral,
    referralCounts: providerPortalData.referralCounts,
    serviceOptions: providerPortalData.serviceOptions,
    statusOptions: providerPortalData.statusOptions
  }
}

// Shared prototype session defaults.
router.use((req, res, next) => {
  req.session.data = req.session.data || {}
  req.session.data.auth = req.session.data.auth || { isSignedIn: false }

  res.locals.currentUrl = req.originalUrl
  res.locals.auth = req.session.data.auth
  res.locals.portal = providerPortalData

  return next()
})

// Dashboard
router.get("/", (req, res) => {
  if (!req.session.data.auth.isSignedIn) {
    return res.redirect("/login")
  }

  return res.render("index", getDashboardViewModel(req.query))
})

// Authentication
router.get("/login", (req, res) => {
  if (req.session.data.auth.isSignedIn) {
    return res.redirect("/")
  }

  return res.render("login", {
    values: {
      email: req.session.data.lastAttemptedEmail || ""
    },
    ...emptyLoginState
  })
})

router.post("/login", (req, res) => {
  const email = String(req.body.email || "").trim()
  const password = String(req.body.password || "").trim()
  const errors = []

  req.session.data.lastAttemptedEmail = email

  if (!email) {
    errors.push({
      text: "Enter your email address",
      href: "#email"
    })
  }

  if (!password) {
    errors.push({
      text: "Enter your password",
      href: "#password"
    })
  }

  if (errors.length) {
    return res.render("login", {
      values: { email },
      errors,
      fieldErrors: {
        email: !email,
        password: !password
      }
    })
  }

  req.session.data.auth = {
    isSignedIn: true,
    email,
    displayName: providerPortalData.profile.organisationName
  }

  return res.redirect("/")
})

router.get("/logout", (req, res) => {
  req.session.data.auth = { isSignedIn: false }
  req.session.data.lastAttemptedEmail = ""

  return res.redirect("/login")
})

// Provider profile
router.get("/profile", requireAuth, (req, res) => {
  const activeTab = req.query.tab === "services" ? "services" : "organisation"

  return res.render("profile/profile", {
    activeTab,
    profile: providerPortalData.profile
  })
})

router.get("/referrals", requireAuth, (req, res) => res.redirect("/"))

// Legacy prototype routes kept for compatibility.
router.get("/start", (req, res) => res.redirect("/login"))
router.get("/home", requireAuth, (req, res) => res.redirect("/"))
router.get("/help", requireAuth, (req, res) => res.redirect("/"))
router.get("/useful-links", requireAuth, (req, res) => res.redirect("/profile"))
