module.exports = {
  referralCounts: {
    total: 8,
    new: 2
  },
  statusOptions: ["New", "In progress", "Closed"],
  serviceOptions: ["Any", "Mental health", "Debt advice", "Housing"],
  referrals: [
    {
      id: "val-48321",
      reference: "VAL-48321",
      status: "New",
      title: "Mental health support",
      veteranName: "Ben Walsh",
      submittedAgo: "today 10:42",
      summary: "Shared with Example Support Charity and Westminster [SW1A]",
      service: "Mental health",
      sharedBy: "Westminster [SW1A]",
      location: "SW1A (London)",
      contactName: "Josh S",
      contactEmail: "josh@example.com",
      contactPhone: "07xxx xxx xxx",
      additionalInfo: "Veteran is looking for a quick triage call and local talking therapy support.",
      tags: ["Health", "Mental health"]
    },
    {
      id: "val-47902",
      reference: "VAL-47902",
      status: "In progress",
      title: "Debt advice and budgeting",
      veteranName: "Aisha Khan",
      submittedAgo: "yesterday 16:10",
      summary: "Shared with Example Support Charity and Lambeth [SE1]",
      service: "Debt advice",
      sharedBy: "Lambeth [SE1]",
      location: "SE1 (London)",
      contactName: "Aisha K",
      contactEmail: "aisha@example.com",
      contactPhone: "07xxx xxx xxx",
      additionalInfo: "Needs support understanding rent arrears and budgeting options before tenancy review.",
      tags: ["Finance", "Debt advice"]
    },
    {
      id: "val-47011",
      reference: "VAL-47011",
      status: "Closed",
      title: "Housing options support",
      veteranName: "Mark Petty",
      submittedAgo: "6 days ago",
      summary: "Shared with Example Support Charity and Camden [NW1]",
      service: "Housing",
      sharedBy: "Camden [NW1]",
      location: "NW1 (London)",
      contactName: "Mark P",
      contactEmail: "mark@example.com",
      contactPhone: "07xxx xxx xxx",
      additionalInfo: "Case closed after local supported housing intake and warm handoff to council officer.",
      tags: ["Housing", "Renting a home"]
    }
  ],
  profile: {
    organisationName: "Example Support Charity London",
    providerSummary: "We provide coordinated support for veterans and families across Greater London, including mental health triage, debt advice and onward referral support.",
    primaryContactEmail: "referrals@organisation.org",
    primaryContactPhone: "020 7946 0123",
    website: "http://example.organisation.com",
    providerType: "Non-Statutory",
    referralInbox: "Referral mails route to [test] mailbox",
    directoryVisibility: "Visible in directory",
    lastUpdated: "Today",
    serviceTypes: ["Health", "Finance", "Employment & training"],
    serviceSubAreas: [
      "Mental health",
      "Debt advice",
      "Career support",
      "Transition support",
      "Education & training"
    ],
    coverageLocations: [
      {
        mode: "In person",
        name: "Westminster [SW1A]",
        distance: "10 miles"
      },
      {
        mode: "In person",
        name: "Lambeth [SE1]",
        distance: "10 miles"
      },
      {
        mode: "In person",
        name: "Camden [NW1]",
        distance: "10 miles"
      },
      {
        mode: "Remote",
        name: "Across Greater London",
        distance: "phone / video"
      }
    ],
    handoffOptions: "Cold: yes | Mid: yes | Warm: yes",
    eligibility: "Veterans and families | Self-referral accepted"
  }
}
