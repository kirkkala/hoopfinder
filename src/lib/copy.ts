import { COURT_PHOTO_MAX_BYTES } from "@/lib/constants";

export const LOCALES = ["fi", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "fi";

type Pair<T> = { fi: T; en: T };

const courtPhotoMaxMegabytes = COURT_PHOTO_MAX_BYTES / (1024 * 1024);

const messages = {
  appName: {
    fi: "Hoop Finder Suomi",
    en: "Hoop Finder Finland",
  },
  region: {
    fi: "Suomi",
    en: "Finland",
  },
  tagline: {
    fi: "Löydä kenttä, käy heittelemässä.",
    en: "Find a hoop, go out and play.",
  },
  metaDefaultTitle: {
    fi: "Kaikki Suomen koripallokentät",
    en: "All basketball courts in Finland",
  },
  metaDescription: {
    fi: "Löydä ulkokoripallokentät Suomesta. Etsi kaupungilla, alueella tai sijainnilla ja ota pallo mukaan.",
    en: "Find outdoor basketball courts in Finland. Search by city, neighborhood or your location — then go hoop.",
  },
  metaDescriptionCount: {
    fi: (count: number) =>
      `Löydä ulkokoripallokentät Suomesta. ${count} kenttää kartalla — etsi kaupungilla, alueella tai sijainnilla.`,
    en: (count: number) =>
      `Find outdoor basketball courts in Finland. ${count} hoops on the map — search by city, neighborhood or location.`,
  },
  metaOgImageAlt: {
    fi: "Hoop Finder Suomi — ulkokoripallokentät Suomessa",
    en: "Hoop Finder Finland — outdoor basketball courts in Finland",
  },
  metaCourtDescription: {
    fi: (name: string, place: string) =>
      `${name} — ${place}. Ulkokoripallokenttä Suomessa. Löydä kartalta Hoop Finderista.`,
    en: (name: string, place: string) =>
      `${name} — ${place}. Outdoor basketball court in Finland. Find it on the Hoop Finder map.`,
  },
  unnamedCourt: {
    fi: "Koripallokenttä",
    en: "Basketball court",
  },
  backToMap: { fi: "Näytä kenttä kartalla", en: "Show hoop on the map" },
  dataFrom: { fi: "Kenttädata päivitetty:", en: "Court data updated:" },
  dataFromSource: { fi: "Kentän tiedot", en: "Court information" },
  betaTooltip: {
    fi: "Beta-versio. Ei valmis, saattaa sisältää bugeja.",
    en: "Beta preview. Not ready yet, might contain bugs.",
  },
  language: { fi: "Language", en: "Language" },
  menu: { fi: "Valikko", en: "Menu" },
  homepage: { fi: "Etusivu", en: "Home" },
  introTitle: {
    fi: "Hoop Finder - Koripallokentät suomessa",
    en: "Hoop Finder - Basketball courts in Finland",
  },
  servicePitch: {
    fi: "Löydä lähin kori ja lähde heittämään! Hoop Finder kokoaa Suomen ulkokentät ja vapaassa käytössä olevat korit ja niiden tiedot yhteen paikkaan.",
    en: "Find the nearest hoop and go shoot! Hoop Finder brings Finland's outdoor courts and free-to-use hoops and their detail information into one place.",
  },
  /** The pitch with the court total in the middle. The total is styled on its own. */
  servicePitchCountLead: {
    fi: "Hoop Finderiin on koottu",
    en: "Hoop Finder lists",
  },
  servicePitchCountTail: {
    fi: "ulkokoripallokenttää ja vapaassa käytössä olevaa koria tietoineen eri puolilta Suomea.",
    en: "outdoor basketball courts and free-to-use hoops across Finland, with their details.",
  },
  introCreatedByTitle: {
    fi: "Mikä tämä palvelu on?",
    en: "What is this service",
  },
  introCreatedBy1: {
    fi: "toteutti sivuston omana harrasteprojektinaan 2026 kun mistään ei löytynyt yhtä paikkaa joka listaisi kaikki Suomen koripallokenttät selkeästi. Kenttien tiedot on tuotu avoimista rajapinnoista sekä käyttäjien itse lisäämistä kenttien tiedoista. Palveluun voi myös lisätä kuvia kentistä.",
    en: "built this site as a side project in the fall of 2026. The court data is fetched from open APIs and users can add missing court data and photos of the courts.",
  },
  introMotivation: {
    fi: "Motivaationa sivuston toteutukselle on yksi paikka mistä löytyy kaikki suomen ulkokoripallokentät ja tätä kautta koripallosta kiinnostuneet ulos liikkumaan enemmän koripallon kanssa.",
    en: "The motivation for building this site is to have one place where all outdoor basketball courts in Finland can be found and through this get people interested in basketball out of the house and moving more with a basketball.",
  },
  /** One sentence in three parts. The middle part opens the feedback form. */
  introFutureLead: { fi: "Palvelua kehitetään jatkuvasti,", en: "The service keeps evolving, and" },
  introFutureFeedback: { fi: "palaute ja kehitysideat", en: "feedback and ideas" },
  introFutureTail: { fi: "otetaan ilolla vastaan!", en: "are very welcome!" },
  kolkkiThanksBody: {
    fi: "Helsingin ja Tampereen korit ovat mukana poikkeuksellisen kattavasti Tomi Waltarin ansiosta. Hän on kiertänyt Kolkki joka koriin -projektissaan 500 paikkaa ja merkinnyt niitä Google Maps -kartalle, josta tiedot haettiin yhteistyössä Hoop Finderiin joulukuussa 2026. Moni näistä koreista puuttuu Lipas ja OpenStreetMap palveluista.",
    en: "Helsinki and Tampere hoops are covered exceptionally well thanks to Tomi Waltari. In his Kolkki joka koriin project he has visited 500 spots and marked them on a Google Maps map, which Hoop Finder imported in December 2026. Many of the hoops are missing from Lipas and OpenStreetMap.",
  },
  kolkkiFollow: {
    fi: "Seuraa Tomin projektia Instagramissa:",
    en: "Follow Tomi's project on Instagram:",
  },
  kolkkiDonate: {
    fi: "Tomi kerää myös lahjoituksia lasten hyväksi:",
    en: "Tomi also raises money for children:",
  },
  kolkkiDonateLink: {
    fi: "lahjoita Unicef-keräykseen",
    en: "donate to his Unicef fundraiser",
  },
  supportDeveloper: {
    fi: "Tue halutessasi kehitystä ja ylläpitoa.",
    en: "Support development and maintenance, if you like.",
  },
  okBroCta: { fi: "Tämä selvä!", en: "Understood!" },
  madeWith: { fi: "Made with", en: "Made with" },
  love: { fi: "love", en: "love" },
  courtDataFrom: {
    fi: "Kohdetiedot:",
    en: "Facility data:",
  },
  lipasFooterPublisher: {
    fi: "Jyväskylän yliopisto",
    en: "University of Jyväskylä",
  },
  lipasCredit: {
    fi: "Jyväskylän yliopisto, Lipas.fi",
    en: "University of Jyväskylä, Lipas.fi",
  },
  kolkkiCredit: {
    fi: "Tomi Waltari, ",
    en: "Tomi Waltari, ",
  },
  footerHide: { fi: "Piilota alapalkki", en: "Hide footer" },
  footerShow: { fi: "Näytä alapalkki", en: "Show footer" },
  osmContributors: {
    fi: "contributors",
    en: "contributors",
  },
  sourceListing: { fi: "Avaa kenttä lähteessä", en: "Open the court in the source" },
  sourceListAnd: { fi: " ja ", en: " and " },
  sourceCodeOn: { fi: "Lähdekoodi", en: "Source code" },
  giveFeedback: { fi: "Anna palautetta", en: "Give feedback" },
  allCourts: { fi: "Kaikki kentät", en: "All courts" },
  allCourtsHeading: { fi: "Kentät kaupungeittain", en: "Courts by city" },
  courtsAsList: { fi: "Kentät kaupungeittain", en: "Courts by city" },
  courtsOnMap: { fi: "Kentät kartalla", en: "Courts on the map" },
  /** The two buttons on the info page that take a visitor into the service. */
  seeCourtsOnMap: { fi: "Katso kentät kartalla", en: "See courts on the map" },
  seeCourtsAsList: { fi: "Katso kentät listana", en: "See courts as a list" },
  allCourtsIntro: {
    fi: (courts: number, places: number, lit: number, closed: number) =>
      listIntro("fi", courts, places, lit, closed),
    en: (courts: number, places: number, lit: number, closed: number) =>
      listIntro("en", courts, places, lit, closed),
  },
  allCourtsLead: {
    fi: "Etsi tai valitse kaupunki ja tutustu sen kenttiin.",
    en: "Search or choose a city and browse its courts.",
  },
  allCourtsCities: { fi: "Kaupungit", en: "Cities" },
  citySearchPlaceholder: { fi: "Etsi kaupunkia", en: "Search a city" },
  citySort: { fi: "Järjestä", en: "Sort" },
  /** Orders for the city list and for one city's courts. */
  citySortOptions: {
    nearest: { fi: "Lähimmät ensin", en: "Nearest first" },
    "a-z": { fi: "A–Ö", en: "A–Ö" },
    "z-a": { fi: "Ö–A", en: "Ö–A" },
    most: { fi: "Eniten kenttiä", en: "Most courts" },
    least: { fi: "Vähiten kenttiä", en: "Fewest courts" },
  },
  cityCourtSearch: { fi: "Etsi nimellä tai alueella", en: "Search by name or area" },
  citySearchEmpty: { fi: "Ei osumia", en: "No matches" },
  citySearchClear: { fi: "Tyhjennä", en: "Clear" },
  cityUnknown: { fi: "Muu", en: "Other" },
  cityCourtCount: {
    fi: (count: number) => `${count} ${count === 1 ? "kenttä" : "kenttää"}`,
    en: (count: number) => `${count} ${count === 1 ? "court" : "courts"}`,
  },
  cityCourtsHeading: {
    fi: (city: string) => `Koripallokentät ${city}`,
    en: (city: string) => `Basketball courts in ${city}`,
  },
  /** City page heading with the total. Null when the city cannot be named in that language. */
  cityCourtsCountHeading: {
    fi: (count: number, place: CityPlace) =>
      place.locative
        ? `${count} ${count === 1 ? "koripallokenttä" : "koripallokenttää"} ${place.locative}`
        : null,
    en: (count: number, place: CityPlace) =>
      place.name
        ? `${count} basketball ${count === 1 ? "court" : "courts"} in ${place.name}`
        : null,
  },
  /** The whole city intro in one piece, for the page description. */
  cityCourtsIntro: {
    fi: (count: number, lit: number, closed: number, place: CityPlace) =>
      joinSentences(cityTotal("fi", count, place), cityDetails("fi", lit, closed)),
    en: (count: number, lit: number, closed: number, place: CityPlace) =>
      joinSentences(cityTotal("en", count, place), cityDetails("en", lit, closed)),
  },
  /** First sentence of the city intro. The city page shows it as the lead. */
  cityCourtsTotal: {
    fi: (count: number, place: CityPlace) => cityTotal("fi", count, place),
    en: (count: number, place: CityPlace) => cityTotal("en", count, place),
  },
  /** The rest of the city intro, after the total. */
  cityCourtsDetails: {
    fi: (lit: number, closed: number) => cityDetails("fi", lit, closed),
    en: (lit: number, closed: number) => cityDetails("en", lit, closed),
  },
  /** Short line under the city name on the share image. */
  cityOgCaption: {
    fi: (count: number) =>
      `${count} ${count === 1 ? "ulkokoripallokenttä" : "ulkokoripallokenttää"}`,
    en: (count: number) => `${count} outdoor basketball ${count === 1 ? "court" : "courts"}`,
  },
  /** Area names for the page source. The city view hides this from sight and screen readers. */
  cityAreasLine: {
    fi: (areas: string[]) => areaSentence("fi", areas),
    en: (areas: string[]) => areaSentence("en", areas),
  },
  breadcrumb: { fi: "Murupolku", en: "Breadcrumb" },
  feedbackTitle: { fi: "Anna palautetta", en: "Give feedback" },
  feedbackLead: {
    fi: "Toiveet, bugiraportit ja muu palaute auttaa parantamaan Hoop Finderiä. Kerro vapaasti, mikä toimii ja mikä ei.",
    en: "Ideas, bug reports, and other feedback help improve Hoop Finder. Say what works and what does not.",
  },
  feedbackFieldTitle: { fi: "Otsikko", en: "Title" },
  feedbackFieldMessage: { fi: "Viesti", en: "Message" },
  feedbackFieldEmail: { fi: "Sähköposti", en: "Email" },
  feedbackEmailHint: {
    fi: "Vapaaehtoinen. Vain jos haluat vastauksen. Osoitetta ei näytetä muualla palvelussa.",
    en: "Optional. Only if you want a reply. The address is not shown anywhere else in the service.",
  },
  feedbackRequiredMark: { fi: "pakollinen", en: "required" },
  feedbackSend: { fi: "Lähetä palaute", en: "Send feedback" },
  feedbackSending: { fi: "Lähetetään…", en: "Sending…" },
  feedbackThanks: {
    fi: "Kiitos, palaute on toimitettu kehittäjälle.",
    en: "Thanks, the feedback has been sent to the developer.",
  },
  feedbackInvalid: {
    fi: "Otsikko ja viesti ovat pakollisia.",
    en: "The title and message are required.",
  },
  feedbackRateLimited: {
    fi: "Tältä yhteydeltä tuli vähän liikaa viestejä. Kokeile myöhemmin uudelleen.",
    en: "A few too many messages came from this connection. Try again later.",
  },
  feedbackUnavailable: {
    fi: "Lähetys ei onnistunut. Kokeile hetken päästä uudelleen.",
    en: "Could not send it. Try again in a moment.",
  },
  searchLabel: { fi: "Etsi kaupunkia tai aluetta", en: "Search a city or neighborhood" },
  searchPlaceholder: {
    fi: "Hae kenttää...",
    en: "Search for a court...",
  },
  searchInstructions: {
    fi: "Etsi hakusanalla tai käytä paikannusta löytääkseen kentät lähellä sinua.",
    en: "Search or use geolocation to find hoops near you.",
  },
  nearMe: {
    idle: { fi: "Paikanna", en: "Locate me" },
    pending: { fi: "Paikannetaan…", en: "Locating…" },
    granted: { fi: "Sijaintisi", en: "Locate" },
    denied: { fi: "Sijainti estetty", en: "Location blocked" },
    unavailable: { fi: "Ei GPS:ää", en: "No GPS" },
  },
  emptyTitle: { fi: "Airball", en: "Airball" },
  emptyHint: {
    fi: "Ei kenttiä näkyvissä, kokeile toista hakusanaa tai zoomaa karttaa.",
    en: "No hoops visible. Try another search term or zoom the map.",
  },
  addressMissing: {
    fi: "Osoitetta ei ilmoitettu",
    en: "Address not reported",
  },
  distanceAway: { fi: "Etäisyys", en: "Distance" },
  showDistance: { fi: "Näytä etäisyys kentälle", en: "Show distance to the court" },
  locateToSeeDistance: {
    fi: "Salli selaimen paikannus niin näet etäisyyden kentälle.",
    en: "Allow geolocation to see the distance to the hoop.",
  },
  locationBlockedHelp: {
    fi: "Sijainnin jakaminen on estetty selaimen asetuksista tälle sivustolle.",
    en: "Location sharing is blocked in your browser settings for this site.",
  },
  lights: { fi: "Valot", en: "Lights" },
  freeUse: { fi: "Ilmainen käyttö", en: "Free use" },
  letsGo: { fi: "Avaa kentän tiedot", en: "Open court info" },
  close: { fi: "Sulje", en: "Close" },
  closeAnnouncement: { fi: "Sulje ilmoitus", en: "Close announcement" },
  showAnnouncement: { fi: "Näytä ilmoitus", en: "Show announcement" },
  courtKind: { fi: "Koripallokenttä", en: "Basketball court" },
  status: { fi: "Tila", en: "Status" },
  address: { fi: "Osoite", en: "Address" },
  showDirections: { fi: "Reittiohjeet (Google Maps)", en: "Directions (Google Maps)" },
  website: { fi: "Verkkosivu", en: "Website" },
  googleMaps: { fi: "maps.google.fi", en: "maps.google.com" },
  administrator: { fi: "Ylläpitäjä", en: "Administrator" },
  owner: { fi: "Omistaja", en: "Owner" },
  // LIPAS search-meta.owner.name / search-meta.admin.name for the v2 codes.
  owners: {
    city: { fi: "Kunta", en: "Municipality" },
    "city-main-owner": {
      fi: "Kuntaenemmistöinen yritys",
      en: "Municipality major owner",
    },
    "company-ltd": { fi: "Yritys", en: "Company ltd" },
    foundation: { fi: "Säätiö", en: "Foundation" },
    "municipal-consortium": { fi: "Kuntayhtymä", en: "Municipal consortium" },
    other: { fi: "Muu", en: "Other" },
    "registered-association": {
      fi: "Rekisteröity yhdistys",
      en: "Registered association",
    },
    state: { fi: "Valtio", en: "State" },
    unknown: { fi: "Ei tiedossa", en: "Unknown" },
  } satisfies Record<string, Pair<string>>,
  admins: {
    "city-education": {
      fi: "Kunta / opetustoimi",
      en: "Municipality / Education",
    },
    "city-other": { fi: "Kunta / muu", en: "Municipality / Other" },
    "city-sports": { fi: "Kunta / liikuntatoimi", en: "Municipality / Sports" },
    "city-technical-services": {
      fi: "Kunta / tekninen toimi",
      en: "Municipality / Technical services",
    },
    "municipal-consortium": { fi: "Kuntayhtymä", en: "Municipal consortium" },
    other: { fi: "Muu", en: "Other" },
    "private-association": {
      fi: "Rekisteröity yhdistys",
      en: "Private / Association",
    },
    "private-company": { fi: "Yritys", en: "Private / Company" },
    "private-foundation": { fi: "Säätiö", en: "Private / Foundation" },
    state: { fi: "Valtio", en: "State" },
    unknown: { fi: "Ei tiedossa", en: "Unknown" },
  } satisfies Record<string, Pair<string>>,
  built: { fi: "Rakennettu", en: "Built" },
  courtFacts: { fi: "Kentän tiedot", en: "Court scouting" },
  padCount: {
    fi: (count: number) => `${count} kenttää`,
    en: (count: number) => `${count} courts`,
  },
  schoolUse: { fi: "Koulukäyttö", en: "School use" },
  fieldType: { fi: "Kenttätyyppi", en: "Field type" },
  fieldTypes: {
    full: { fi: "Normaali koripallo\u00adkenttä", en: "Full court" },
    "one-hoop": { fi: "Yhden korin kenttä", en: "One hoop" },
    mini: { fi: "Minikoripallokenttä", en: "Mini court" },
    street: { fi: "Katukoris", en: "Streetball" },
    "hoop-only": { fi: "Ei kenttää, pelkkä kori", en: "No court, just a hoop" },
  } satisfies Record<string, Pair<string>>,
  hoopCount: {
    fi: (count: number) => (count === 1 ? "1 kori" : `${count} koria`),
    en: (count: number) => (count === 1 ? "1 hoop" : `${count} hoops`),
  },
  waterPoints: {
    yes: { fi: "On", en: "Yes" },
    no: { fi: "Ei ole", en: "No" },
    seasonal: { fi: "Kausittainen", en: "Seasonal" },
  } satisfies Record<string, Pair<string>>,
  lengthM: { fi: "Pituus (m)", en: "Length (m)" },
  widthM: { fi: "Leveys (m)", en: "Width (m)" },
  addCourtUnknown: { fi: "Ei tietoa", en: "Not known" },
  surface: { fi: "Pinta", en: "Surface" },
  surfaceNotes: { fi: "Pintatiedot", en: "Surface notes" },
  dimensions: { fi: "Mitat", en: "Dimensions" },
  area: { fi: "Pinta-ala", en: "Area" },
  toilet: { fi: "WC", en: "Toilet" },
  adjustableRim: { fi: "Säädettävä kori", en: "Adjustable rim" },
  hoopHeight: { fi: "Korin korkeus", en: "Hoop height" },
  hoopHeights: {
    official: { fi: "305 cm", en: "305 cm" },
    lower: { fi: "Alle 305 cm", en: "Under 305 cm" },
  },
  lightingNotes: { fi: "Valaistustiedot", en: "Lighting notes" },
  waterPoint: { fi: "Vesipiste", en: "Water point" },
  matchClock: { fi: "Pelikello", en: "Match clock" },
  scoreboard: { fi: "Tulostaulu", en: "Scoreboard" },
  notesFrom: {
    fi: (source: string) => `Lisätiedot (${source})`,
    en: (source: string) => `Notes from ${source}`,
  },
  notesFromListing: { fi: "Lisätiedot", en: "Notes" },
  photogallery: { fi: "Kuvagalleria", en: "Photo gallery" },
  courtLocation: { fi: "Sijainti kartalla", en: "Location on the map" },
  mapZoomIn: { fi: "Lähennä", en: "Zoom in" },
  mapZoomOut: { fi: "Loitonna", en: "Zoom out" },
  otherCourts: { fi: "Muut kentät tässä osoitteessa", en: "Other courts at this address" },
  noPhotos: {
    fi: "Ei kuvia vielä. Ota kuva kun käyt kentällä, tai lisää kuva jos sinulla on jo sellainen.",
    en: "No photos yet. Take one when you play here, or upload a photo if you already have one.",
  },
  databaseUnavailable: {
    fi: "Tietokantaan ei saada yhteyttä.",
    en: "Can't reach the database.",
  },
  addCourtDatabaseBody: {
    fi: "Kenttää ei voi juuri nyt lisätä. Yritä hetken kuluttua uudelleen.",
    en: "A court can't be added right now. Try again in a moment.",
  },
  addPhoto: { fi: "Lisää kuva", en: "Add photo" },
  photoGuide: {
    fi: "Lisää kuvia kentästä. Älä lisää kuvia ihmisistä ellet ole saaneet heiltä kuvauslupaa. Ylläpito pidättää oikeuden poistaa sopimattomat kuvat.",
    en: "Add photos of the court. No people, unless everyone in it has agreed or cannot be recognized. The admin can remove a photo that doesn't belong.",
  },
  photoEmailHidden: {
    fi: "Sähköpostiosoitettasi ei näytetä palvelussa. Emme spammaa, mutta saatamme kiittää lisätyistä kuvista.",
    en: "Your email address is not shown in the service. We don't spam, we might thank you for the photos.",
  },
  photoBy: {
    fi: (name: string) => `Kuva: ${name}`,
    en: (name: string) => `Photo: ${name}`,
  },
  photoChoose: { fi: "Valitse kuva", en: "Choose a photo" },
  photoFileMissing: { fi: "Valitse kuva.", en: "Choose a photo." },
  photoDescription: { fi: "Kuvateksti", en: "Photo description" },
  photoDescriptionPlaceholder: { fi: "Anna lyhyt kuvateksti", en: "Enter a short description" },
  photoEmailInvalid: {
    fi: "Tarkista sähköpostiosoite.",
    en: "Check the email address.",
  },
  photoAlt: {
    fi: (name: string) => `Kuva kentästä ${name}`,
    en: (name: string) => `Photo of ${name}`,
  },
  photoPrevious: { fi: "Edellinen kuva", en: "Previous photo" },
  photoNext: { fi: "Seuraava kuva", en: "Next photo" },
  photoCarousel: { fi: "karuselli", en: "carousel" },
  photoCarouselSlide: { fi: "kuva", en: "slide" },
  photoSlide: {
    fi: (current: number, total: number, description: string | null) =>
      description ? `Kuva ${current}/${total}. ${description}` : `Kuva ${current}/${total}`,
    en: (current: number, total: number, description: string | null) =>
      description ? `Photo ${current} of ${total}. ${description}` : `Photo ${current} of ${total}`,
  },
  photoTooLarge: {
    fi: `Kuva on liian suuri. Enimmäiskoko on ${courtPhotoMaxMegabytes} Mt.`,
    en: `That photo is too large. Maximum size is ${courtPhotoMaxMegabytes} MB.`,
  },
  photoType: {
    fi: "Käytä JPG-, PNG- tai WebP-kuvaa.",
    en: "Use a JPG, PNG, or WebP image.",
  },
  photosFull: {
    fi: "Tähän kenttään ei mahdu enempää kuvia.",
    en: "This court can't take more photos.",
  },
  photoRateLimit: {
    fi: "Liian monta lähetystä. Kokeile myöhemmin uudelleen.",
    en: "Too many submissions. Try again later.",
  },
  photoError: {
    fi: "Kuvan lataus epäonnistui. Yritä uudelleen.",
    en: "Could not upload the photo. Try again.",
  },
  photoDelete: { fi: "Poista kuva", en: "Delete photo" },
  photoDeleteConfirm: {
    fi: "Poistetaanko tämä kuva? Tätä ei voi perua.",
    en: "Delete this photo? This cannot be undone.",
  },
  photoChangeError: {
    fi: "Kuvan muutos epäonnistui. Yritä uudelleen.",
    en: "Could not update the photo. Try again.",
  },
  yes: { fi: "Kyllä", en: "Yes" },
  no: { fi: "Ei", en: "No" },
  notReported: { fi: "Ei ilmoitettu", en: "Not reported" },
  addCourt: { fi: "Lisää kenttä", en: "Add court" },
  addCourtConfirmHere: { fi: "Lisää kenttä", en: "Add court" },
  addCourtExit: { fi: "Poistu", en: "Exit" },
  addCourtLead: {
    fi: "Puuttuko Hoop Finderistä kenttä? Täällä voit lisätä sen.",
    en: "Make the service better by adding a missing court.",
  },
  addCourtHint: {
    fi: "Paikanna itsesi kartalta tai zoomaa lähemmäs ja napsauta lisätäksesi kentän. Voit lisätä kentän sivulle kuvia kun lisäämäsi tiedot on tallennettu ja hyväksytty ylläpidon toimesta.",
    en: "Locate yourself on the map or zoom in closer and tap the map to add it. Once the court is approved by an admin, you can also add photos to it. Once the court is approved by an admin, you can also add photos to it.",
  },
  addCourtInfoOpen: { fi: "Ohje", en: "Help" },
  addCourtHintZoom: {
    fi: "Zoomaa lähemmäs merkitäksesi korin sijainnin mahdollisimman tarkasti.",
    en: "Zoom in closer to mark the hoop location as accurately as possible.",
  },
  addCourtZoomTitle: { fi: "Zoomaa lähemmäs", en: "Zoom in closer" },
  addCourtName: { fi: "Kentän nimi", en: "Court name" },
  addCourtNamePlaceholder: {
    fi: "Esim. Puiston koripallokenttä",
    en: "e.g. Park basketball court",
  },
  addCourtAddress: { fi: "Osoite", en: "Address" },
  addCourtAddressPlaceholder: {
    fi: "Paratiisitie 13, 00100 Helsinki",
    en: "Paratiisitie 13, 00100 Helsinki",
  },
  addCourtAddressLoading: {
    fi: "Haetaan osoitetta…",
    en: "Looking up the address…",
  },
  addCourtEmail: { fi: "Sähköpostiosoitteesi", en: "Your email address" },
  addCourtEmailHelp: {
    fi: "Lähetämme sinulle sähköpostiin vahvistuslinkin muokkauksesta.",
    en: "We'll send a confirmation link to your email.",
  },
  addCourtEmailUpdates: {
    fi: "Ylläpito voi tarvittaessa myös kysyä lisätietoja tai ilmoittaa päivityksistä. Emme lähetä spammia eikä sähköpostiosoitettasi näytetä palvelussa.",
    en: "An admin may also ask for extra details, or tell you about updates. We won't spam you and your email address is not shown in the service.",
  },
  addCourtSubmit: { fi: "Tallenna", en: "Save" },
  addCourtContinue: { fi: "Jatka kentän tietoihin", en: "Continue to court details" },
  addCourtEditBasics: { fi: "Muokkaa", en: "Edit" },
  addCourtBasicsHeading: { fi: "Perustiedot", en: "Basics" },
  addCourtDetailsHeading: { fi: "Lisätiedot kentästä", en: "More about the court" },
  addCourtDetailsMore: {
    fi: "Vieritä alas, lomakkeella on lisää täytettävää.",
    en: "Scroll down, the form has more fields to fill in.",
  },
  addCourtDetailsReady: {
    fi: "Hienoa! Tallenna, jahka olet tyytyväinen.",
    en: "Nice! Save once you're happy.",
  },
  addCourtDetailsLead: {
    fi: "Täytä mitä tiedät, lomakkeen lopussa on myös kenttä palautetta varten. Tallenna kun olet valmis.",
    en: "Fill in what you know, then save. There is also a field for feedback at the end of the form.",
  },
  addCourtRequiredMark: { fi: "pakollinen", en: "required" },
  addCourtMissing: {
    fi: (fields: string) => `Täytä vielä: ${fields}.`,
    en: (fields: string) => `Still needed: ${fields}.`,
  },
  addCourtMeasure: {
    fi: "Mitat ja pinta-ala kirjoitetaan numeroina.",
    en: "Enter dimensions and area as numbers.",
  },
  addCourtGreeting: { fi: "Terveiset kehittäjälle", en: "A note for the developer" },
  addCourtGreetingHint: {
    fi: "Palaute tai terveiset. Ei näytetä muille käyttäjille, vain ylläpito näkee palautteet ja terveiset.",
    en: "Feedback or greetings. Hidden from other visitors. Only an admin can see the feedback and greetings.",
  },
  addCourtCancel: { fi: "Sulje", en: "Close" },
  addCourtShowMap: { fi: "Näytä kartta", en: "Show map" },
  addCourtShowForm: { fi: "Näytä lomake", en: "Show form" },
  addCourtDiscardAsk: {
    fi: "Sulje ja poista syöttämäsi tiedot?",
    en: "Close and delete what you entered?",
  },
  addCourtDiscardConfirm: { fi: "Sulje", en: "Close" },
  addCourtDiscardKeep: { fi: "Palaa lomakkeeseen", en: "Back to the form" },
  addCourtSending: { fi: "Lähetetään…", en: "Sending…" },
  addCourtError: {
    fi: "Lähetys epäonnistui. Kokeile uudelleen.",
    en: "Could not send. Try again.",
  },
  addCourtRateLimit: {
    fi: "Liian monta lähetystä. Kokeile myöhemmin uudelleen.",
    en: "Too many submissions. Try again later.",
  },
  addCourtEmailError: {
    fi: "Vahvistusviestin lähetys epäonnistui. Kokeile uudelleen.",
    en: "Could not send the confirmation email. Try again.",
  },
  addCourtInvalid: {
    fi: "Tarkista tiedot. Sähköpostin pitää olla kelvollinen.",
    en: "Check the details. Email must be valid.",
  },
  addCourtUnavailable: {
    fi: "Kenttien lisääminen ei ole juuri nyt käytössä.",
    en: "Adding courts is not available right now.",
  },
  addCourtTooClose: {
    fi: "Tässä on jo kenttä ihan lähellä",
    en: "There is already a court close by",
  },
  addCourtTooCloseBody: {
    fi: "Valitse toinen paikka kartalta.",
    en: "Pick another place on the map.",
  },
  addCourtSuccessLead: {
    fi: "Kiitos kun autat tekemään palvelusta paremman!",
    en: "Thank you for contributing with making the service better!",
  },
  addCourtSuccess: {
    fi: "Sait sähköpostiisi vahvistuslinkin, klikkaa sitä ja kenttä julkaistaan pian!",
    en: "You received a confirmation link in your email, click it and the court will be published soon!",
  },
  suggestContribute: { fi: "Muokkaa kentän tietoja", en: "Edit the court details" },
  suggestEditSubmitted: {
    fi: "Tämä kenttä on käyttäjän lisäämä, voit muokata tietoja jos havaitsit niissä puutteita.",
    en: "This court was added by a visitor, edit the information if you noticed any mistakes",
  },
  suggestEditKolkki: {
    fi: "Tämän kentän on kartoittanut Tomi Waltari Kolkki joka koriin -projektissaan. Voit korjata tai täydentää tietoja Hoop Finderiin, ylläpito tarkistaa muutokset.",
    en: "This court was mapped by Tomi Waltari in his Kolkki joka koriin project. Correct or complete the details to Hoop Finder and an admin will review the change suggestions.",
  },
  fieldSuggestion: { fi: "Ehdotus", en: "Suggestion" },
  suggestEditSavedTitle: { fi: "Tallennettu", en: "Saved" },
  suggestEditSaved: { fi: "Muutos on nyt julkaistu.", en: "The change is published." },
  adminEditSuggestions: { fi: "Korjausehdotukset", en: "Suggested corrections" },
  adminEditUnconfirmed: {
    fi: "Vahvistuslinkkiä ei ole vielä avattu.",
    en: "The confirmation link has not been opened yet.",
  },
  adminEditRemoved: { fi: "Poistettu", en: "Removed" },
  suggestHoopHeightLead: {
    fi: "Korin korkeuden voi kuitenkin ilmoittaa Hoop Finderiin, sitä tietoa ei ole lähdepalvelussa.",
    en: "You can add the hoop height in Hoop Finder. It is not in the source.",
  },
  lipasEditSource: {
    fi: "Jyväskylän yliopiston Lipas.fi",
    en: "University of Jyväskylä, Lipas.fi",
  },
  lipasEditAfter: {
    fi: "palvelusta. Jos tiedoissa on virheitä tai puutteita, ilmoita niistä Jyväskylän Yliopistolle Lipas-palvelussa:",
    en: "service. If something is wrong or missing, let University of Jyväskylä Lipas administrators know:",
  },
  catalogEditBefore: {
    fi: "Kentän tiedot on haettu",
    en: "Court details come from the",
  },
  catalogEditAfter: {
    fi: "palvelusta. Tietojen päivitys tai muokkaus tulee tehdä lähdepalvelussa:",
    en: "service. Go there to update or edit the court details in the source service:",
  },
  suggestEditSubmit: { fi: "Lähetä ehdotus", en: "Send suggestion" },
  suggestEditUnchanged: {
    fi: "Muuta ainakin yhtä tietoa.",
    en: "Change at least one fact.",
  },
  suggestEditSuccessTitle: { fi: "Tarkista sähköpostisi", en: "Check your email" },
  suggestEditSuccess: {
    fi: "Sait vahvistuslinkin. Klikkaa sitä, niin ehdotus tulee ylläpidon tarkistettavaksi.",
    en: "You received a confirmation link. Open it and an admin will check the suggestion.",
  },
  suggestEditThanksBody: {
    fi: "Ylläpito sai ilmoituksen ja tarkistaa korjauksen pian.",
    en: "An admin was notified and will check the correction soon.",
  },
  confirmThanksTitle: { fi: "Kiitos!", en: "Thank you!" },
  confirmThanksBody: {
    fi: "Ylläpito sai ilmotuksen vahvistuksesta, tarkistaa tiedot ja hyväksyy lisäyksesi pian!",
    en: "Administrator was notified of the confirmation. They will check the details and approve it soon!",
  },
  confirmCourtInvalidTitle: {
    fi: "Linkki ei kelpaa",
    en: "Link is not valid",
  },
  confirmCourtInvalid: {
    fi: "Vahvistuslinkki ei ole voimassa.",
    en: "This confirmation link is not valid.",
  },
  confirmNotifyFailedTitle: {
    fi: "Ilmoitus ei lähtenyt",
    en: "The notification didn't send",
  },
  confirmNotifyFailed: {
    fi: "Avaa vahvistuslinkki uudelleen.",
    en: "Open the confirmation link again.",
  },
  addCourtOutsideFinland: {
    fi: "Valitse paikka Suomesta.",
    en: "Pick a place in Finland.",
  },
  addCourtOnWater: {
    fi: "Vesialue",
    en: "Water",
  },
  addCourtOnWaterBody: {
    fi: "Eihän laiteta kenttiä veteen, valitse toinen paikka.",
    en: "Let'not put hoops in the water, pick another place.",
  },
  pendingComingSoon: {
    fi: "Käyttäjän lisäämä kenttä.",
    en: "Court added by a visitor.",
  },
  pendingAddedOn: {
    fi: (date: string) => `Kenttä on lisätty käyttäjän toimesta ${date}`,
    en: (date: string) => `Court added by a visitor on ${date}`,
  },
  statusUnderReview: { fi: "Odottaa tarkistusta", en: "Waiting to be checked" },
  statusAwaitingEmail: {
    fi: "Odottaa vahvistusta",
    en: "Waiting for confirmation",
  },
  pendingPublishAfterReview: {
    fi: "Kentän tiedot julkaistaan palvelussa kun ylläpito on tarkistanut sen.",
    en: "The court information is published after an admin has reviewed it.",
  },
  sourceSubmitted: {
    fi: "Käyttäjän lisäämä",
    en: "Added by a visitor",
  },
  sourceSubmittedBy: {
    fi: (name: string) => `Käyttäjän ${name} lisäämä`,
    en: (name: string) => `Added by ${name}`,
  },
  signIn: { fi: "Kirjaudu", en: "Sign in" },
  signOut: { fi: "Kirjaudu ulos", en: "Sign out" },
  signInNotRequired: {
    fi: "Kirjautuminen toistaiseksi vain pääkäyttäjille.",
    en: "Only for system administrators for now.",
  },
  signInTitle: { fi: "Kirjaudu", en: "Sign in" },
  signInGoogle: { fi: "Google sign in", en: "Google sign in" },
  signInNotAdmin: {
    fi: (email: string) => `Sähköpostiosoitteellasi ${email} ei ole ylläpito-oikeutta.`,
    en: (email: string) => `Your email address ${email} does not have admin access.`,
  },
  signInUnavailable: {
    fi: "Google-kirjautuminen ei ole vielä käytössä.",
    en: "Google sign-in is not available yet.",
  },
  signInError: {
    fi: "Kirjautuminen epäonnistui. Yritä uudelleen.",
    en: "Sign-in failed. Try again.",
  },
  adminFeedbackTitle: { fi: "Palaute", en: "Feedback" },
  adminFeedbackEmpty: { fi: "Ei vielä palautetta.", en: "No feedback yet." },
  adminFeedbackCount: {
    fi: (count: number) => (count === 1 ? "1 viesti" : `${count} viestiä`),
    en: (count: number) => (count === 1 ? "1 message" : `${count} messages`),
  },
  adminFeedbackNotes: { fi: "Muistiinpanot", en: "Notes" },
  adminFeedbackNotesHint: {
    fi: "Esimerkiksi jos vastasit jo.",
    en: "For example, if you already replied.",
  },
  adminFeedbackNotesSaved: { fi: "Tallennettu", en: "Saved" },
  adminFeedbackSaveNotes: { fi: "Tallenna muistiinpanot", en: "Save notes" },
  sentBy: { fi: "Lähettäjä", en: "Sender" },
  adminFeedbackNoEmail: { fi: "Anonyymi", en: "Anonymous" },
  adminNav: { fi: "Hallinta", en: "Admin" },
  adminTabHome: { fi: "Hallinta", en: "Admin" },
  adminTabFeedback: { fi: "Palaute", en: "Feedback" },
  adminTabPhotos: { fi: "Kuvat", en: "Photos" },
  adminTabCourts: { fi: "Kentät", en: "Courts" },
  adminTabEdits: { fi: "Korjaus", en: "Edits" },
  adminTitle: { fi: "Hallintapaneeli", en: "Admin panel" },
  adminEmpty: {
    fi: "Ei käyttäjien lisäämiä kenttiä.",
    en: "No visitor-submitted courts.",
  },
  adminUnavailable: {
    fi: "Hallintapaneeli ei ole juuri nyt käytössä.",
    en: "Admin panel is not available right now.",
  },
  adminCourtsTitle: { fi: "Käyttäjien lisäämät kentät", en: "Courts added by visitors" },
  adminEditsEmpty: {
    fi: "Ei tarkistettavia korjausehdotuksia.",
    en: "No suggestions to review.",
  },
  adminPhotosTitle: { fi: "Kentät, joihin lisätty kuvia", en: "Courts with photos" },
  adminPhotosEmpty: {
    fi: "Yhdelläkään kentällä ei ole kuvia.",
    en: "No court has photos yet.",
  },
  adminPhotoCount: {
    fi: (count: number) => (count === 1 ? "1 kuva" : `${count} kuvaa`),
    en: (count: number) => (count === 1 ? "1 photo" : `${count} photos`),
  },
  adminCourtCount: {
    fi: (count: number) => {
      const noun = count === 1 ? "kenttä" : "kenttää";
      return `${count} ${noun}`;
    },
    en: (count: number) => {
      const noun = count === 1 ? "court" : "courts";
      return `${count} ${noun}`;
    },
  },
  adminEditCount: {
    fi: (count: number) => (count === 1 ? "1 ehdotus" : `${count} ehdotusta`),
    en: (count: number) => (count === 1 ? "1 suggestion" : `${count} suggestions`),
  },
  adminEditFilterEmpty: {
    fi: "Ei ehdotuksia tässä näkymässä.",
    en: "No suggestions in this view.",
  },
  adminFilter: { fi: "Suodatus", en: "Filter" },
  adminFilterAll: { fi: "Kaikki", en: "All" },
  adminFilterPending: { fi: "Odottaa", en: "Pending" },
  adminFilterUnconfirmed: { fi: "Vahvistamatta", en: "Unconfirmed" },
  adminFilterEmpty: {
    fi: "Ei kenttiä tässä näkymässä.",
    en: "No courts in this view.",
  },
  adminStatusPublished: { fi: "Julkaistu", en: "Published" },
  adminStatusPending: { fi: "Odottaa julkaisua", en: "Pending publication" },
  adminStatusConfirmed: { fi: "Vahvistettu", en: "Confirmed" },
  adminStatusUnconfirmed: { fi: "Vahvistamatta", en: "Unconfirmed" },
  adminUnconfirmedNotice: {
    fi: "Käyttäjä ei ole vielä vahvistanut kentän lisäystä.",
    en: "The visitor has not confirmed the email link yet.",
  },
  adminEdit: { fi: "Muokkaa", en: "Edit" },
  adminEditCancel: { fi: "Peruuta", en: "Cancel" },
  adminEditError: {
    fi: "Tallennus epäonnistui. Kokeile uudelleen.",
    en: "Could not save. Try again.",
  },
  adminPublish: { fi: "Julkaise", en: "Publish" },
  adminPublishConfirm: {
    fi: (name: string) => `Julkaistaanko “${name}”? Käyttäjälle lähetetään sähköposti.`,
    en: (name: string) => `Publish “${name}”? An email will be sent to the visitor.`,
  },
  adminPublishEditConfirm: {
    fi: (name: string) => `Julkaistaanko korjaus kentälle “${name}”?`,
    en: (name: string) => `Publish the correction for “${name}”?`,
  },
  adminUnpublish: { fi: "Piilota", en: "Unpublish" },
  adminUnpublishConfirm: {
    fi: (name: string) => `Piilotetaanko “${name}”?`,
    en: (name: string) => `Hide “${name}”?`,
  },
  adminSaving: { fi: "Tallennetaan…", en: "Saving…" },
  adminStatusError: {
    fi: "Tilan vaihto epäonnistui. Kokeile uudelleen.",
    en: "Could not update status. Try again.",
  },
  adminSubmittedAt: { fi: "Lähetetty", en: "Submitted" },
  adminDelete: { fi: "Poista", en: "Delete" },
  adminDeleteConfirm: {
    fi: (name: string) => `Poistetaanko “${name}” pysyvästi? Tätä ei voi perua.`,
    en: (name: string) => `Delete “${name}” permanently? This cannot be undone.`,
  },
  adminEditDelete: { fi: "Poista ehdotus", en: "Remove suggestion" },
  adminEditDeleteConfirm: {
    fi: (name: string) =>
      `Poistetaanko vain korjausehdotus kentälle “${name}”? Kenttä jää paikalleen.`,
    en: (name: string) => `Remove only the suggestion for “${name}”? The court stays.`,
  },
  adminEditDeleteError: {
    fi: "Ehdotuksen poisto epäonnistui. Kokeile uudelleen.",
    en: "Could not remove the suggestion. Try again.",
  },
  adminDeleteError: {
    fi: "Poisto epäonnistui. Kokeile uudelleen.",
    en: "Could not delete the court. Try again.",
  },
  statusPending: { fi: "Tarkistettavana", en: "Pending review" },
  statusOpen: { fi: "Avoinna", en: "Open" },
  statusTemporarilyClosed: {
    fi: "Tilapäisesti kiinni",
    en: "Temporarily closed",
  },
  statusPermanentlyClosed: {
    fi: "Poistettu käytöstä",
    en: "Permanently closed",
  },
  statusUnknown: { fi: "Ei tiedossa", en: "Unknown" },
  surfaces: {
    asphalt: { fi: "Asfaltti", en: "Asphalt" },
    concrete: { fi: "Betoni", en: "Concrete" },
    synthetic: { fi: "Synteettinen", en: "Synthetic" },
    "artificial-turf": { fi: "Tekonurmi", en: "Artificial turf" },
    "sand-infilled-artificial-turf": {
      fi: "Hiekka\u00adteko\u00adnurmi",
      en: "Sand-infilled turf",
    },
    sand: { fi: "Hiekka", en: "Sand" },
    stone: { fi: "Kivi", en: "Stone" },
    "rock-dust": { fi: "Kivituhka", en: "Rock dust" },
    gravel: { fi: "Sora", en: "Gravel" },
    fine_gravel: { fi: "Hieno sora", en: "Fine gravel" },
    other: { fi: "Muu", en: "Other" },
    // OpenStreetMap surface codes that are not in the LIPAS list above.
    acrylic: { fi: "Akryyli", en: "Acrylic" },
    artificial_turf: { fi: "Tekonurmi", en: "Artificial turf" },
    compacted: { fi: "Tiivistetty kivimurske", en: "Compacted gravel" },
    dirt: { fi: "Maa", en: "Dirt" },
    grass: { fi: "Nurmi", en: "Grass" },
    grass_paver: { fi: "Nurmikivi", en: "Grass paver" },
    paved: { fi: "Kestopäällyste", en: "Paved" },
    paving_stones: { fi: "Kivilaatoitus", en: "Paving stones" },
    plastic: { fi: "Muovi", en: "Plastic" },
    rubber: { fi: "Kumi", en: "Rubber" },
    scrub: { fi: "Pensaikko", en: "Scrub" },
    tartan: { fi: "Tartan", en: "Tartan" },
    tiiliskivet: { fi: "Tiiliskivet", en: "Brick pavers" },
    unpaved: { fi: "Päällystämätön", en: "Unpaved" },
  } satisfies Record<string, Pair<string>>,
  loadingCourts: { fi: "Haetaan kenttiä…", en: "Fetching courts…" },
  courtCount: {
    fi: (count: number) => {
      const noun = count === 1 ? "kenttä" : "kenttää";
      return `${count} ${noun} kartalla`;
    },
    en: (count: number) => {
      const noun = count === 1 ? "hoop" : "hoops";
      return `${count} ${noun} on the map`;
    },
  },
  errorTitle: { fi: "Aikalisä", en: "Timeout" },
  errorHint: {
    fi: "Jokin meni pieleen. Yritä uudelleen.",
    en: "The app missed this shot. Try again without leaving the page.",
  },
  tryAgain: { fi: "Yritä uudelleen", en: "Try again" },
  notFoundTitle: { fi: "Airball!", en: "Airball!" },
  notFoundHint: {
    fi: "Kenttä hukassa (404 - sivua ei löydy).",
    en: "Court is missing (404 - page not found).",
  },
  toHomepage: { fi: "Etusivulle", en: "To the homepage" },
  courtNotFound: { fi: "Kenttää ei löydy", en: "Court not found" },
};

function listIntro(
  locale: "fi" | "en",
  courts: number,
  places: number,
  lit: number,
  closed: number,
): string {
  const facts = countedFacts(locale, lit, closed);
  if (locale === "fi") {
    const court = courts === 1 ? "ulkokoripallokenttä" : "ulkokoripallokenttää";
    const place = places === 1 ? "yhdellä paikkakunnalla" : `${places} paikkakunnalla`;
    return joinSentences(`Hoop Finderissa on ${courts} ${court} ${place} ympäri Suomen.`, facts);
  }
  const court = courts === 1 ? "outdoor basketball court" : "outdoor basketball courts";
  const place = places === 1 ? "1 place" : `${places} places`;
  return joinSentences(`Hoop Finder lists ${courts} ${court} in ${place} across Finland.`, facts);
}

/** `locative` is the Finnish "where" form, such as "Helsingissä". Null when it is not known. */
export type CityPlace = { name: string | null; locative: string | null };

function cityTotal(locale: "fi" | "en", count: number, place: CityPlace): string {
  if (locale === "fi") {
    const courts = `${count} ${count === 1 ? "ulkokoripallokenttä" : "ulkokoripallokenttää"}`;
    return place.locative ? `${place.locative} on ${courts}.` : `${courts}.`;
  }
  const courts = `${count} outdoor basketball ${count === 1 ? "court" : "courts"}`;
  return place.name ? `${place.name} has ${courts}.` : `${courts}.`;
}

function cityDetails(locale: "fi" | "en", lit: number, closed: number): string {
  return joinSentences(
    countedFacts(locale, lit, closed),
    locale === "fi"
      ? "Avaa kenttä listalta nähdäksesi lisää tietoja sekä sijainnin kartalla."
      : "Open a court to see the details and the map.",
  );
}

/** Lighting is only known where it is marked, so the count is a lower bound. */
function countedFacts(locale: "fi" | "en", lit: number, closed: number): string {
  const parts: string[] = [];
  if (locale === "fi") {
    if (lit > 0) parts.push(`Valaistus on ainakin ${lit} kentällä`);
    if (closed > 0) {
      parts.push(`${closed} ${closed === 1 ? "kenttä" : "kenttää"} on tilapäisesti suljettu`);
    }
    return parts.length > 0 ? `${parts.join(", ja ")}.` : "";
  }
  if (lit > 0) parts.push(`At least ${lit} ${lit === 1 ? "has" : "have"} lighting`);
  if (closed > 0) parts.push(`${closed} ${closed === 1 ? "is" : "are"} temporarily closed`);
  return parts.length > 0 ? `${parts.join(", and ")}.` : "";
}

function areaSentence(locale: "fi" | "en", areas: string[]): string {
  if (areas.length === 0) return "";
  const names = joinNames(areas, locale);
  if (locale === "fi") return areas.length === 1 ? `Alue: ${names}.` : `Alueita: ${names}.`;
  return areas.length === 1 ? `Area: ${names}.` : `Areas: ${names}.`;
}

function joinNames(names: string[], locale: "fi" | "en"): string {
  if (names.length < 2) return names[0] ?? "";
  const last = names.at(-1);
  const rest = names.slice(0, -1);
  if (locale === "fi") return `${rest.join(", ")} ja ${last}`;
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${rest.join(", ")}, and ${last}`;
}

function joinSentences(...parts: string[]): string {
  return parts.filter(Boolean).join(" ");
}

type Resolve<T> =
  T extends Pair<infer U> ? U : T extends object ? { [K in keyof T]: Resolve<T[K]> } : T;

export type Copy = Resolve<typeof messages> & { locale: Locale };

function isPair(value: unknown): value is Pair<unknown> {
  return (
    !!value &&
    typeof value === "object" &&
    Object.keys(value).length === 2 &&
    "fi" in value &&
    "en" in value
  );
}

function resolveMessages(node: unknown, locale: Locale): unknown {
  if (isPair(node)) return node[locale];
  if (node && typeof node === "object") {
    return Object.fromEntries(
      Object.entries(node).map(([key, value]) => [key, resolveMessages(value, locale)]),
    );
  }
  return node;
}

export function getCopy(locale: Locale = DEFAULT_LOCALE): Copy {
  return {
    locale,
    ...(resolveMessages(messages, locale) as Resolve<typeof messages>),
  };
}

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "fi" || value === "en";
}
