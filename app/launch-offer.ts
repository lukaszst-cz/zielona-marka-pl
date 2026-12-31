const contactHref = (name: string) => `/kontakt?pakiet=${encodeURIComponent(name)}`;

export const launchOffer = {
  endsAt: Date.parse("2027-02-01T00:00:00+01:00"),
  until: "31 stycznia 2027",
  onePage: {
    name: "Strona jednostronicowa",
    price: "899 zł",
    regularPrice: "1 449 zł",
    saving: "550 zł",
    contactHref: contactHref("Strona jednostronicowa, oferta na start 899 zł netto"),
  },
  card: {
    name: "Wizytówka",
    price: "799 zł",
    regularPrice: "899 zł",
    saving: "100 zł",
    contactHref: contactHref("Wizytówka, oferta na start 799 zł netto"),
  },
} as const;
