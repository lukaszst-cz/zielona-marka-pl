export const launchOffer = {
  endsAt: Date.parse("2027-02-01T00:00:00+01:00"),
  until: "31 stycznia 2027",
  price: "899 zł",
  regularPrice: "1 449 zł",
  saving: "550 zł",
  contactHref: `/kontakt?pakiet=${encodeURIComponent("Strona jednostronicowa, oferta na start 899 zł netto")}`,
} as const;
