"use strict";

/* ---------- preferences of this display ---------- */

// Kept in the browser, not in the service: a phone used as remote control wants
// other choices than the kiosk screen.
// on a very low screen the bar starts small, it would take a third of the height otherwise
const BAR_DEFAULT = innerHeight < 420 ? "small" : "medium";
const pref = (key, fallback) => {
  try { return localStorage.getItem(key) ?? fallback; } catch (e) { return fallback; }
};
const setPref = (key, value) => { try { localStorage.setItem(key, value); } catch (e) { /* stays default */ } };


const STRINGS = {
  en: {
    webradio: "Web radio", dab: "DAB+", fm: "FM", settings: "Settings",
    favorites: "Favorites", popular: "Popular", search: "Search", go: "Go",
    genresTab: "Genres", loadMore: "Load more", allGenres: "Genres", searchStations: "Station or genre",
    scopeLanguage: "In English", scopeWorld: "Worldwide",
    genres: { pop: "Pop", rock: "Rock", charts: "Charts & hits", news: "News", talk: "Talk & culture", public: "Public radio",
      schlager: "Schlager", folk_de: "German folk", oldies: "Oldies", "70s": "70s", "80s": "80s", "90s": "90s", "2000s": "2000s",
      dance: "Dance & electronic", chill: "Chillout & lounge", hiphop: "Hip-hop & rap", alternative: "Alternative & indie",
      metal: "Metal", jazz: "Jazz", soul: "Soul, funk & blues", classical: "Classical", country: "Country & folk",
      world: "Reggae & Latin", christian: "Christian", kids: "Kids", sport: "Sport", comedy: "Comedy & audio drama",
      regional: "Regional & local", christmas: "Christmas" },
    noFavorites: "No favorites yet. Tap the star next to a station.",
    noResults: "No stations found.", loading: "Loading…",
    sdrReport: "SDR diagnostics", gainDefault: "Default", unknownDriver: "Driver version unknown",
    gainNext: "Gain changes apply the next time you start the receiver. Leave the default if unsure.",
    oldV4: "This driver may be too old for the Blog V4. Check for a V4-compatible librtlsdr package.",
    dabBlock: "One block", dabPick: "Select a DAB+ block",
    scan: "Scan for stations", scanning: "Scanning block", found: "found",
    reception: "Reception", noSignal: "No signal",
    noServices: "No stations stored yet. Start a scan.",
    noSdr: "No RTL-SDR stick found", notInstalled: "not installed", noMpv: "mpv is not installed",
    running: "Running", quit: "Quit", expert: "Expert receiver",
    output: "Audio output", save: "Save", remove: "Remove",
    tuner: "Receiver", tunerSub: "Shortwave, 2 m, 70 cm …", squelch: "Squelch", off: "off",
    signal: "Signal", gainLabel: "Gain", stereo: "Stereo", muted: "squelched", zoom: "Zoom",
    waterfall: "Waterfall", on: "on", tooSmall: "needs more memory",
    wifiSaving: "Wi-Fi power saving",
    device: "Device", brightness: "Brightness", wifi: "Wi-Fi", wifiPassword: "Password for", connect: "Connect",
    connecting: "Connecting…", connected: "connected", update: "Update RadioKiosk", updating: "Updating…", checkUpdates: "Look for updates", checking: "Looking…",
    available: "available", updateTo: "Update to", autoUpdate: "Update by itself at night", software: "Software",
    updateFailed: v => `The update to ${v} did not start and was turned back. The version before it is running.`,
    noSelfUpdate: "This copy was not set up by the installer and does not update itself.",
    toneLabel: "Sound", toneNames: { tick: "Ticking", knock: "Knocking", bell: "Bell", beeps: "Beeps" },
    addVideo: "Add a video", videoSending: percent => `Sending the video: ${percent} %`,
    videoConverting: "Making the clip… On a small computer this takes a few minutes.", videoAdded: "Video added",
    videoHint: "A video is cut to its first 30 seconds and kept small and without sound. It runs in a loop until the slide show moves on.",
    managePictures: "Manage pictures", addPictures: "Add pictures", uploading: (n, of) => `Sending picture ${n} of ${of}…`,
    picturesAdded: n => `${n} added`, picturesFailed: n => `${n} could not be added`, deleteChosen: n => n === 1 ? "Delete the chosen picture" : `Delete the ${n} chosen`,
    manageHint: "Tap pictures to choose them for deleting. Adding works from this device's files, so most easily from a phone or computer through the remote control.",
    manageDemo: "These sample pictures belong to RadioKiosk. With your first own picture a folder of your own is started, and from then on only your pictures are shown.",
    nightMode: "At night", nightModes: { none: "as by day", same: "as by day, but dimmed", dim: "only the dimmed clock", off: "display off" },
    nightHint: "At night, whatever the idle screen shows by day (pictures, news) can be dimmed, replaced by the dimmed clock, or the display switched off. A touch always brings it back.",
    powerTile: "Switch off", powerAsk: "Really switch the device off? Wait for the display to go dark before pulling the plug.",
    wakeTone: "Only the sound, no station", wakeToneHint: "With a station chosen, the sound is only heard if the station does not come up.", nightFrom: "Night from", nightTo: "until",
    oclock: h => `${h}:00`, autostopAfter: "Stops by itself after", autostopHours: h => `${h} h without a touch`, autostopAt: "Stops every day at", never: "never",
    notesSub: "Short notes", noteNew: "New note", noteNone: "No notes yet.", noteEdit: "Edit", notePin: "Pin to the top", notePinned: "Pinned",
    noteExport: "Save all as a text file", noteText: "Note",
    reminders: "Reminders", remindersSub: "For a day, until acknowledged", remNew: "New reminder", remNone: "No reminders yet.",
    remText: "What to remember", remDay: "Day", remTime: "Time of day", remAllDay: "all day", remRepeat: "Repeats",
    remRepeats: { "": "once", day: "daily", week: "weekly", month: "monthly", year: "yearly" },
    remDone: "Done", remLater: m => m < 60 ? `In ${m} min` : m < 1440 ? `In ${m / 60} h` : "Tomorrow", remDue: "Due now", remComing: "Coming up",
    remPast: "Acknowledged", remBanner: "Reminder", remMore: n => `and ${n} more`, remSince: "since",
    clockTitle: "Date and time", clockZone: "Time zone", clockAuto: "Set from the internet", clockSynced: "in step with the internet",
    clockNotSynced: "not in step yet", clockSet: "Set", clockRegion: "Region", clockManualHint: "With the clock set from the internet, date and time cannot be set by hand. Switch that off first.",
    clockBrowserHint: "A new time zone shows in this window after the next restart of the device.",
    upToDate: "Already up to date", updated: "Fetched and checked – restarting with the new version", restart: "Restart", shutDown: "Shut down",
    sure: "Tap again to confirm", liveStream: "Listen along on other devices (remote control must be on):",
    scanChannels: "Scan", stopScan: "Stop scan", onAir: "Scheduled to be on the air now, within ±250 kHz (EiBi list)", onNow: "on now", daily: "daily",
    broadcastGroups: { german: "In German", english: "In English for Europe", others: "Other languages for Europe" },
    broadcastsHint: "From the current EiBi schedule, your local time. Stations on the air right now come first; whether they can be heard depends on antenna and conditions.",
    record: "Record", recordButton: "Record button", recordingTo: "Recording to Music/RadioKiosk",
    warn: { undervoltage: "The power supply is too weak: reception suffers and the SDR stick may hang.",
      autostop: "Playback was stopped because nobody had operated the radio for a long time (see Settings)." },
    adsb: "Aircraft", adsbSub: "Live map (ADS-B)", aircraftSeen: "aircraft received", withPosition: "with position",
    weather: "Weather", wind: "Wind", rain: "Rain", today: "Today", yesterday: "Yesterday", tomorrow: "Tomorrow",
    needLocation: "Set your location first: Settings → Location.",
    location: "Location", locationHint: "Move the map until the cross marks your place.", locationSave: "Use this place",
    locationSet: "set", locationUnset: "not set", sleepTimer: "Sleep timer", minutes: "min",
    language: "Language", languages: { en: "English", de: "Deutsch" },
    manage: "Manage favorites", moveUp: "Move up", moveDown: "Move down", clearAll: "Remove all", clearSure: "Really remove all?",
    kinds2: { webradio: "Web radio", dab: "DAB+", fm: "FM", tuner: "Receiver" },
    list: "List", remote: "Remote control", remoteOn: "on", remoteHint: "Phones and computers in your network can now open:",
    remoteWarning: "There is no password: everyone in this network can operate the radio.",
    alarm: "Alarm", alarmOn: "Alarm is on", alarmOff: "Alarm is off", wakesWith: "Wakes with",
    wakesWithNothing: "Play a station once; the alarm can then wake with it.",
    wakeLast: "Station heard last", wakeFixed: "Always", wakeFix: "Always wake with",
    sound: "Sound", soundModes: { auto: "Auto", stereo: "Stereo", mono: "Mono" },
    gallery: "Gallery", gallerySub: "Slide show", gallerySetup: "Set up the gallery", chooseFolder: "Choose folder",
    galleryIntro: "Shows the pictures of a folder as a slide show: without anything on top through the Gallery tile, and behind the clock where the idle screen is set to show the gallery.",
    galleryNetwork: "A USB stick or a network folder can be chosen once this computer has mounted it.",
    galleryUnset: "No folder chosen yet.", galleryEmpty: "There are no pictures in the chosen folder.",
    folderMissing: "folder not found – stick or network folder missing?", pictures: "pictures",
    slideTime: "Change every", shuffle: "Shuffle", galleryIdle: "On the idle screen",
    takeFolder: "Use this folder", picturesHere: "pictures directly in it",
    podcasts: "Podcasts", subscriptions: "Subscribed", noSubscriptions: "No podcasts subscribed yet. Find one under Search.",
    subscribe: "Subscribe", subscribedOn: "Subscribed", noEpisodes: "This podcast has no episodes to play.", heardTo: "heard to",
    podcastDirectory: "Podcast directory", directories: { fyyd: "fyyd", apple: "Apple Podcasts", podcastindex: "Podcast Index" },
    directoryHint: "Where the search looks for podcasts. fyyd and Apple work without a key; the Podcast Index is free as well, but needs a key and a secret from podcastindex.org.",
    apiKey: "Key", apiSecret: "Secret", notSet: "not set", isSet: "set",
    news: "News", newsSub: "RSS reader", manageFeeds: "News feeds", addFeed: "Add feed", feedAddress: "Address of the feed (RSS or Atom)",
    noArticles: "No articles yet.", noFeeds: "No feed chosen yet. Pick one under News feeds.",
    sensors: "Sensors", sensorsSub: "433 MHz", sensorsWaiting: "Listening for wireless sensors … many only report every few minutes.",
    sensorWords: { humidity: "humidity", battery: "battery low", wind: "wind", rain: "rain", ago: "ago", channel: "channel" },
    ais: "Ships", aisSub: "Live map (AIS)", shipsSeen: "ships received",
    timer: "Timer", timerSub: "and stopwatch", stopwatch: "Stopwatch", start: "Start", stopIt: "Stop", reset: "Reset", cancel: "Cancel", ok: "OK",
    timeUp: "Time is up",
    idleContent: "Shows", idleContents: { clock: "clock", gallery: "gallery", weather: "weather", feed: "news", spots: "DX cluster", verse: "Bible verse" },
    idleContentsHint: "Switch on what the idle screen is to show. With more than one it changes between them. The clock alone is black and dims the display; everything else keeps it bright.",
    idleTimes: "How long each one stays", sleepHold: "Hold the button to switch the sleep timer off.",
    idleNoLocation: "The weather needs a location. Until one is set the idle screen leaves it out.",
    galleryFit: "Pictures", galleryFits: { whole: "whole picture", smart: "zoom slightly", fill: "fill the screen" },
    galleryPan: "Pan over cropped pictures", galleryPans: { up: "from the bottom up", down: "from the top down", off: "off" },
    galleryPanRange: "Pan covers", galleryPanRanges: { 80: "most of the picture (calm)", 100: "all of the picture", 50: "the middle half (very calm)" },
    galleryEffect: "Change", galleryEffects: { fade: "fade", slide: "wipe", flip: "turn the page", zoom: "zoom in", mix: "in turn" },
    subfoldersToo: "Subfolders", demoPictures: "Demo pictures (no folder of your own chosen yet)",
    sectionPlayback: "Playback", sectionDisplay: "Display", sectionContent: "Content", sectionReception: "Reception",
    sectionDevice: "Device and network", idleAfter: "Starts after",
    suggestions: "Suggestions", tiles: "Tiles on the start screen", tilesHint: "Tap a tile to hide it or bring it back.",
    shown: "shown", hiddenTile: "hidden",
    propagation: "Propagation", propagationSub: "Sun, bands, MUF", sunspots: "Sunspots", solarWind: "Solar wind", xray: "X-ray",
    geomagnetic: "Geomagnetic field", noiseLevel: "Noise", bandConditions: "Shortwave bands", day: "Day", night: "Night",
    conditions: { good: "good", fair: "fair", poor: "poor" }, mufHere: "MUF over", sondeAway: "km away, measured",
    minutesAgo: "min ago", noSonde: "No ionosonde nearby has reported lately; set your location for the MUF.",
    propagationCredit: "Figures and band conditions: N0NBH (hamqsl.com). MUF: KC2G from the GIRO ionosondes.",
    moon: "Moon", moonLit: "lit", nextFull: "Full moon", nextNew: "New moon", showMoon: "Moon", showSpace: "Propagation",
    sun: "Sun", sunrise: "Sunrise", sunset: "Sunset", daylight: "Daylight", showSun: "Sunrise and sunset",
    sunDown: "The sun does not rise today", sunUp: "The sun does not set today",
    extrasHint: "Sun, moon and propagation appear on the idle screen and in the weather tile. Sunrise and sunset need the location.",
    moonPhases: ["New moon", "Waxing crescent", "First quarter", "Waxing gibbous", "Full moon", "Waning gibbous", "Last quarter", "Waning crescent"],
    qso: "QSO log", qsoSub: "Logbook", newQso: "New entry", myCall: "My call sign", listener: "Listener (SWL)",
    exportAdif: "Save as ADIF", exportCsv: "Save as CSV", savedTo: "Saved to", download: "Download", noQsos: "The log is empty.",
    callSign: "Call sign", frequencyMhz: "Frequency (MHz)", bandLabel: "Band", modeLabel: "Mode", rstSent: "RST sent",
    rstRcvd: "RST received", rstHeard: "RST (as heard)", opName: "Name", qth: "QTH", locator: "Locator", notes: "Notes",
    workedStation: "Was working", timeUtc: "Time (UTC)", now: "now", saveEntry: "Save", deleteEntry: "Delete", fromReceiver: "From the receiver",
    survey: "Radio survey", surveySub: "What is on the air?", surveyIntro: "Sweeps a range again and again for the chosen time and reports what was on the air: what comes and goes (somebody transmitting), what is always there, and narrow carriers that look like interference. Takes the SDR stick; what was playing through it stops.",
    surveyRange: "Range", surveyTime: "Duration", oneSweep: "one sweep", startSurvey: "Start the survey", surveyRunning: "Survey running",
    sweepsDone: "sweeps", saveReport: "Save the report", newSurvey: "New survey", lastReport: "Last report",
    surveyRanges: { all: "Everything", hf: "Shortwave (0.5–30 MHz)", vhf: "VHF (30–300 MHz)", uhf: "UHF (300–1000 MHz)", air: "Air band", "2m": "2 m", "70cm": "70 cm", pmr: "PMR446" },
    centresTitle: "Where activity is expected", nowAndThen: "On the air now and then (somebody transmitting)",
    suspectsTitle: "Narrow and always there where people talk (possible interference)", steadyTitle: "Always there (broadcast, data links)",
    ghostsLeftOut: "{n} signals were left out because the receiver produced them itself.",
    alwaysCarrier: "always occupied (a carrier?)", fewSweeps: "With so few sweeps, what comes and goes can hardly be told from what is always there: take more time or a smaller range.",
    bandsTitle: "Bands", quiet: "quiet", activeIn: "active in", ofSweeps: "% of the sweeps", overNoise: "dB over noise",
    occupiedShare: "% occupied", signalsWord: "signals", alwaysWord: "always there", noneFound: "Nothing found.", tapToListen: "Tap a line to listen there.",
    surveySummary: "{signals} signals in {sweeps} sweeps over {seconds} s, slices of {slice} kHz",
    spots: "On the air", spotsSub: "DX cluster, POTA", dxCluster: "DX cluster", allBands: "All bands", staleSince: "not refreshed for",
    feedGroups: { news: "News", tech: "Technology and space", radio: "Radio" }, serviceGone: "RadioKiosk does not answer. Is the service running?",
    music: "Music", musicSub: "Your own files", playAll: "Play all", shuffled: "Shuffled", noMusic: "There is no music in this folder.",
    musicFolder: "Music folder", musicMissing: "The music folder cannot be opened – is the stick or network folder missing?",
    audiobooks: "Audiobooks", audiobooksSub: "LibriVox, free", myBooks: "My books", keepBook: "Keep", keptBook: "Kept",
    noBooks: "No book kept yet. These are heard most:", noChapters: "This book has no chapters to play.",
    satellites: "Satellites", satellitesSub: "Passes overhead", passNow: "overhead now", highest: "up to", passIn: "in",
    noPasses: "No pass in the next 24 hours.", orbitsOld: "orbit data is {n} hours old",
    compass: ["N", "NE", "E", "SE", "S", "SW", "W", "NW"],
    aprs: "APRS", aprsSub: "Positions by radio", aprsSeen: "stations received", weatherAlerts: "Official warnings (weather, civil protection)", until: "until",
    verse: "Bible verse", verseIntro: "A verse for every day on the idle screen, the same one the Bible Verse Widget shows. Choose it under Idle screen › Shows.",
    verseSource: "Source", verseSources: { list: "Curated list", losungen: "Herrnhuter Losungen" },
    verseTranslation: "Translation", verseTranslations: { auto: "as the interface", de: "Deutsch (Luther 1912)", en: "English (WEB)", es: "Español (RVR 1909)" },
    verseReference: "Show the reference",
    losungenHow: "The Losungen are not part of RadioKiosk. Download this year's file (XML) from losungen.de/digital, where you accept the terms, and import it here: from another device through its browser, or from a folder of this computer such as a USB stick. Until then the curated list is shown.",
    losungenPhone: "Easiest with the phone or laptop the file was downloaded on: open this address in its browser, go to Settings › Bible verse there and tap \"Import a file from this device\".",
    losungenPhoneOn: "Remote control is on, so the address works now.", losungenPhoneOff: "For that, switch on remote control first: Settings › Device and network.",
    losungenThere: "Imported:", losungenMissing: "No file imported yet for", losungenUpload: "Import a file from this device",
    losungenFolder: "Import from a folder of this computer", losungenImported: "Imported the Losungen for",
    theme: "Design", themes: { dark: "dark", light: "light" },
    media: "Online media", mediaSub: "via yt-dlp", mediaKept: "Kept", mediaSearch: "Search words or an address", mediaLive: "live",
    mediaOpening: "yt-dlp is looking for the stream …", mediaNoneKept: "Nothing kept yet. The star beside a title keeps it here, the star beside the search field keeps the search.",
    mediaMissing: "yt-dlp is not installed. It can be fetched from its project into RadioKiosk's own folder.", mediaFetch: "Fetch yt-dlp",
    mediaRenew: "Renew yt-dlp", mediaHint: "The Online media tile finds and opens its titles with the program yt-dlp and plays their sound. The sites it reads change often: if titles stop playing, renew yt-dlp here. The newest version is fetched from its project into RadioKiosk's own folder.",
    about: "about", dayBefore: "The day before yesterday", testTone: "Test tone", sides: { left: "left", right: "right", both: "both" },
    calendar: "Calendar", calendarSub: "What comes next", calendarAdd: "Add a calendar", calendarManage: "Calendars", calendarRefresh: "Fetch again",
    calendarName: "Name of the calendar", calendarAddress: "Its address (iCal, https://… or webcal://…)", calendarRemove: "Stop reading",
    calendarEmpty: "Nothing in the coming weeks.",
    calendarIntro: "Shows the dates of calendars kept elsewhere: a Google or Apple calendar, the waste collection dates of your town, school holidays, a club. Each of them offers an address for subscribing (iCal). The calendars are only read, never changed.",
    calendarHint: "The address is long: typing it is easiest from a phone or computer by remote control. The star removes a calendar.",
    smart: "Smart home", smartSub: "Switches and values", smartKinds: { switch: "Switch", field: "Value" }, smartDone: "done", smartDo: "Do it",
    smartAddSwitch: "Add a switch", smartAddField: "Add a value", smartEdit: "Change", smartDoneEditing: "Finished", smartEditHint: "Tap an entry to change or delete it.",
    smartName: "Name", smartAddress: "Address (http://…)", smartMethod: "Called with", smartBody: "Sent along (text or JSON)", smartAsk: "Ask before", smartPath: "Value in the answer (e.g. state)",
    smartUnit: "Unit", smartToken: "Access token",
    smartIntro: "For what is reachable in your network: a switch calls an address when you tap it (a webhook of Home Assistant, ioBroker or Node-RED, a Shelly or Tasmota plug); a value shows what an address answers, a temperature for instance.",
    smartSwitchHint: "A switch calls its address when tapped. For a Home Assistant webhook: http://homeassistant.local:8123/api/webhook/NAME, called with POST. \"Ask before\" suits a garage door.",
    smartFieldHint: "A value shows the answer of its address, asked for again every half minute. Where the answer is JSON, name the value in it, with dots for what lies deeper (state, attributes.temperature). An access token is sent as \"Authorization: Bearer …\", as Home Assistant wants it.",
    alertRead: "Read", alertTone: "Sound for extreme warnings", alertLevels: { minor: "Notice", moderate: "Warning", severe: "Severe warning", extreme: "Extreme warning" },
    tickerSetting: "Headline or weather in the header",
    hamTiles: "Radio hobby", hamHint: "Aircraft, ships, radio sensors, APRS, propagation, DX cluster, satellites, QSO log, radio survey and the expert receivers. A tile whose program is not installed stays away.",
    mediaSearches: "Kept searches", mediaTitles: "Kept titles", paused: "Paused", mediaKeepSearch: "Keep this search", mediaDating: "date loading …",
    tileSize: "Tiles", bar: "Bottom bar", barSizes: { small: "small", medium: "medium", large: "large" },
    idle: "Idle screen", keyboard: "On-screen keyboard", keyboardModes: { auto: "auto", on: "on", off: "off" },
    bluetooth: "Bluetooth", btSub: "Speakers and phone", btVisible: "Let a phone connect", btVisibleFor: "Visible for",
    btPhoneHint: "Then pick this device in the phone's Bluetooth settings and play music.",
    btScan: "Search for speakers", btScanning: "Searching…", btConnected: "connected", btPaired: "paired", btNew: "new",
    seconds: "s",
    version: "Version", receiverSetting: "How FM and the receiver listen",
    receiverIntro: "The SDR stick only delivers raw radio data. A program on this computer turns it into sound. RadioKiosk has two of them:",
    engineName: "Own receiver", engineSub: "built into RadioKiosk",
    enginePoints: ["+stereo", "+station name and radio text (RDS)", "+waterfall", "+retunes without a gap", "-needs more processing power"],
    rtlName: "rtl_fm", rtlSub: "classic program from the rtl-sdr package",
    rtlPoints: ["-mono", "-no station name, no radio text", "-no waterfall", "-short gap on every retune", "+light on the processor"],
    loadNow: "On this computer the own receiver needs {n} % of one processor core.",
    loadRule: "Automatic picks it up to {n} % (the mark) and rtl_fm above that.",
    loadNone: "The own receiver cannot run here (NumPy or the stick's library is missing), so rtl_fm is used.",
    runsWith: "runs with", choiceAuto: "Automatic",
    wmo: { 0: "Clear", 1: "Mostly clear", 2: "Partly cloudy", 3: "Overcast", 45: "Fog", 51: "Drizzle", 61: "Rain",
           66: "Freezing rain", 71: "Snow", 80: "Showers", 85: "Snow showers", 95: "Thunderstorm" },
    fmScanning: "Scanning the band…", fmFound: "Found", fmSaved: "Saved",
    enterFrequency: "Up to 1750: MHz · from 2000: kHz",
    relevel: "Reset remembered gain",
    relevelHint: "The tuner gain adjusts itself and is remembered per band. Reset it after changing the antenna or location.",
    kinds: { analog: "Headphone jack / built-in", usb: "USB", bluetooth: "Bluetooth", hdmi: "HDMI" },
  },
  de: {
    webradio: "Webradio", dab: "DAB+", fm: "UKW", settings: "Einstellungen",
    favorites: "Favoriten", popular: "Beliebt", search: "Suche", go: "Los",
    genresTab: "Genres", loadMore: "Mehr laden", allGenres: "Genres", searchStations: "Sender oder Genre",
    scopeLanguage: "Deutschsprachig", scopeWorld: "Weltweit",
    genres: { pop: "Pop", rock: "Rock", charts: "Charts & Hits", news: "Nachrichten", talk: "Wort & Kultur", public: "Öffentlich-rechtlich",
      schlager: "Schlager", folk_de: "Volksmusik", oldies: "Oldies", "70s": "70er", "80s": "80er", "90s": "90er", "2000s": "2000er",
      dance: "Dance & Elektro", chill: "Chillout & Lounge", hiphop: "Hip-Hop & Rap", alternative: "Alternative & Indie",
      metal: "Metal", jazz: "Jazz", soul: "Soul, Funk & Blues", classical: "Klassik", country: "Country & Folk",
      world: "Reggae & Latin", christian: "Christlich", kids: "Kinder", sport: "Sport", comedy: "Comedy & Hörspiel",
      regional: "Regional & Lokal", christmas: "Weihnachten" },
    noFavorites: "Noch keine Favoriten. Tippe auf den Stern neben einem Sender.",
    noResults: "Keine Sender gefunden.", loading: "Lädt…",
    sdrReport: "SDR-Diagnose", gainDefault: "Standard", unknownDriver: "Treiberversion unbekannt",
    gainNext: "Die Verstärkung gilt ab dem nächsten Start des Empfangs. Im Zweifel Standard wählen.",
    oldV4: "Der Treiber ist für den Blog V4 möglicherweise zu alt. Bitte V4-kompatibles librtlsdr-Paket prüfen.",
    dabBlock: "Einzelblock", dabPick: "DAB+-Block auswählen",
    scan: "Sendersuchlauf", scanning: "Suche in Block", found: "gefunden",
    reception: "Empfang", noSignal: "Kein Signal",
    noServices: "Noch keine Sender gespeichert. Starte einen Suchlauf.",
    noSdr: "Kein RTL-SDR-Stick gefunden", notInstalled: "nicht installiert", noMpv: "mpv ist nicht installiert",
    running: "Läuft", quit: "Beenden", expert: "Experten-Empfänger",
    output: "Tonausgabe", save: "Speichern", remove: "Entfernen",
    tuner: "Empfänger", tunerSub: "Kurzwelle, 2 m, 70 cm …", squelch: "Rauschsperre", off: "aus",
    signal: "Signal", gainLabel: "Verstärkung", stereo: "Stereo", muted: "Rauschsperre zu", zoom: "Zoom",
    waterfall: "Wasserfall", on: "an", tooSmall: "braucht mehr Arbeitsspeicher",
    wifiSaving: "WLAN-Stromsparen",
    device: "Gerät", brightness: "Helligkeit", wifi: "WLAN", wifiPassword: "Passwort für", connect: "Verbinden",
    connecting: "Verbinde…", connected: "verbunden", update: "RadioKiosk aktualisieren", updating: "Aktualisiere…", checkUpdates: "Nach Updates suchen", checking: "Suche…",
    available: "verfügbar", updateTo: "Aktualisieren auf", autoUpdate: "Nachts von selbst aktualisieren", software: "Software",
    updateFailed: v => `Das Update auf ${v} ist nicht gestartet und wurde zurückgenommen. Die Version davor läuft weiter.`,
    noSelfUpdate: "Diese Kopie wurde nicht vom Installer eingerichtet und aktualisiert sich nicht selbst.",
    toneLabel: "Ton", toneNames: { tick: "Ticken", knock: "Klopfen", bell: "Glocke", beeps: "Piepen" },
    addVideo: "Video hinzufügen", videoSending: percent => `Sende das Video: ${percent} %`,
    videoConverting: "Erstelle den Clip … Auf einem kleinen Rechner dauert das einige Minuten.", videoAdded: "Video hinzugefügt",
    videoHint: "Ein Video wird auf seine ersten 30 Sekunden gekürzt und klein und ohne Ton behalten. Es läuft in Schleife, bis die Diashow weitergeht.",
    managePictures: "Bilder verwalten", addPictures: "Bilder hinzufügen", uploading: (n, of) => `Sende Bild ${n} von ${of}…`,
    picturesAdded: n => `${n} hinzugefügt`, picturesFailed: n => `${n} ließen sich nicht hinzufügen`, deleteChosen: n => n === 1 ? "Das gewählte Bild löschen" : `Die ${n} gewählten löschen`,
    manageHint: "Tippe Bilder an, um sie zum Löschen auszuwählen. Hinzufügen geht aus den Dateien dieses Geräts, also am einfachsten vom Handy oder PC über die Fernbedienung.",
    manageDemo: "Diese Beispielbilder gehören zu RadioKiosk. Mit deinem ersten eigenen Bild wird ein eigener Ordner angelegt, und ab dann werden nur noch deine Bilder gezeigt.",
    nightMode: "Nachts", nightModes: { none: "wie am Tag", same: "wie am Tag, aber abgedunkelt", dim: "nur die abgedunkelte Uhr", off: "Display aus" },
    nightHint: "Nachts lässt sich das, was der Ruhebildschirm tagsüber zeigt (Bilder, Nachrichten), abdunkeln, durch die abgedunkelte Uhr ersetzen oder das Display ganz ausschalten. Eine Berührung holt es immer zurück.",
    powerTile: "Ausschalten", powerAsk: "Gerät wirklich ausschalten? Warte, bis das Display dunkel ist, bevor du den Stecker ziehst.",
    wakeTone: "Nur der Ton, kein Sender", wakeToneHint: "Ist ein Sender gewählt, erklingt der Ton nur, wenn der Sender nicht kommt.", nightFrom: "Nacht ab", nightTo: "bis",
    oclock: h => `${h} Uhr`, autostopAfter: "Stoppt von selbst nach", autostopHours: h => `${h} h ohne Bedienung`, autostopAt: "Stoppt jeden Tag um", never: "nie",
    notesSub: "Kurze Notizen", noteNew: "Neue Notiz", noteNone: "Noch keine Notizen.", noteEdit: "Bearbeiten", notePin: "Oben anheften", notePinned: "Angeheftet",
    noteExport: "Alle als Textdatei sichern", noteText: "Notiz",
    reminders: "Erinnerungen", remindersSub: "Für einen Tag, bis quittiert", remNew: "Neue Erinnerung", remNone: "Noch keine Erinnerungen.",
    remText: "Woran erinnern", remDay: "Tag", remTime: "Uhrzeit", remAllDay: "ganztägig", remRepeat: "Wiederholung",
    remRepeats: { "": "einmalig", day: "täglich", week: "wöchentlich", month: "monatlich", year: "jährlich" },
    remDone: "Erledigt", remLater: m => m < 60 ? `In ${m} min` : m < 1440 ? `In ${m / 60} h` : "Morgen", remDue: "Jetzt fällig", remComing: "Demnächst",
    remPast: "Quittiert", remBanner: "Erinnerung", remMore: n => `und ${n} weitere`, remSince: "seit",
    clockTitle: "Datum und Uhrzeit", clockZone: "Zeitzone", clockAuto: "Aus dem Internet stellen", clockSynced: "im Takt mit dem Internet",
    clockNotSynced: "noch nicht im Takt", clockSet: "Stellen", clockRegion: "Region", clockManualHint: "Solange die Uhr aus dem Internet gestellt wird, lassen sich Datum und Uhrzeit nicht von Hand stellen. Schalte das zuerst aus.",
    clockBrowserHint: "Eine neue Zeitzone zeigt dieses Fenster nach dem nächsten Neustart des Geräts.",
    upToDate: "Bereits aktuell", updated: "Geladen und geprüft – starte mit der neuen Version neu", restart: "Neu starten", shutDown: "Ausschalten",
    sure: "Zum Bestätigen noch einmal tippen", liveStream: "Auf anderen Geräten mithören (Fernbedienung muss an sein):",
    scanChannels: "Suchlauf", stopScan: "Suchlauf stoppen", onAir: "Laut Sendeplan jetzt auf Sendung, im Umkreis von ±250 kHz (EiBi-Liste)", onNow: "jetzt", daily: "täglich",
    broadcastGroups: { german: "Auf Deutsch", english: "Auf Englisch für Europa", others: "Andere Sprachen für Europa" },
    broadcastsHint: "Aus dem aktuellen EiBi-Sendeplan, in deiner Ortszeit. Sender, die gerade senden, stehen oben; ob man sie hört, hängt von Antenne und Ausbreitung ab.",
    record: "Aufnehmen", recordButton: "Aufnahmeknopf", recordingTo: "Aufnahme läuft nach Musik/RadioKiosk",
    warn: { undervoltage: "Das Netzteil ist zu schwach: Der Empfang leidet und der SDR-Stick kann sich aufhängen.",
      autostop: "Die Wiedergabe wurde gestoppt, weil das Radio lange nicht bedient wurde (siehe Einstellungen)." },
    adsb: "Flugzeuge", adsbSub: "Live-Karte (ADS-B)", aircraftSeen: "Flugzeuge empfangen", withPosition: "mit Position",
    weather: "Wetter", wind: "Wind", rain: "Regen", today: "Heute", yesterday: "Gestern", tomorrow: "Morgen",
    needLocation: "Lege zuerst deinen Standort fest: Einstellungen → Standort.",
    location: "Standort", locationHint: "Verschiebe die Karte, bis das Kreuz auf deinem Ort liegt.", locationSave: "Diesen Ort übernehmen",
    locationSet: "festgelegt", locationUnset: "nicht festgelegt", sleepTimer: "Sleep-Timer", minutes: "min",
    language: "Sprache", languages: { en: "English", de: "Deutsch" },
    manage: "Favoriten verwalten", moveUp: "Nach oben", moveDown: "Nach unten", clearAll: "Alle entfernen", clearSure: "Wirklich alle entfernen?",
    kinds2: { webradio: "Webradio", dab: "DAB+", fm: "UKW", tuner: "Empfänger" },
    list: "Liste", remote: "Fernbedienung", remoteOn: "an", remoteHint: "Handys und Rechner in deinem Netz können jetzt öffnen:",
    remoteWarning: "Es gibt kein Passwort: Jeder in diesem Netz kann das Radio bedienen.",
    alarm: "Wecker", alarmOn: "Wecker ist an", alarmOff: "Wecker ist aus", wakesWith: "Weckt mit",
    wakesWithNothing: "Spiele einmal einen Sender; danach kann der Wecker damit wecken.",
    wakeLast: "Zuletzt gehörter Sender", wakeFixed: "Immer", wakeFix: "Immer wecken mit",
    sound: "Ton", soundModes: { auto: "Auto", stereo: "Stereo", mono: "Mono" },
    gallery: "Galerie", gallerySub: "Diashow", gallerySetup: "Galerie einrichten", chooseFolder: "Ordner wählen",
    galleryIntro: "Zeigt die Bilder eines Ordners als Diashow: über die Kachel Galerie ohne alles darüber, und hinter der Uhr, wenn der Ruhebildschirm auf Galerie gestellt ist.",
    galleryNetwork: "Ein USB-Stick oder ein Netzwerkordner lässt sich wählen, sobald dieser Rechner ihn eingebunden hat.",
    galleryUnset: "Noch kein Ordner gewählt.", galleryEmpty: "Im gewählten Ordner liegen keine Bilder.",
    folderMissing: "Ordner nicht gefunden – fehlt der Stick oder der Netzwerkordner?", pictures: "Bilder",
    slideTime: "Wechsel alle", shuffle: "Zufällige Reihenfolge", galleryIdle: "Im Ruhebildschirm",
    takeFolder: "Diesen Ordner nehmen", picturesHere: "Bilder direkt darin",
    podcasts: "Podcasts", subscriptions: "Abonniert", noSubscriptions: "Noch kein Podcast abonniert. Unter Suche findest du welche.",
    subscribe: "Abonnieren", subscribedOn: "Abonniert", noEpisodes: "Dieser Podcast hat keine abspielbaren Folgen.", heardTo: "gehört bis",
    podcastDirectory: "Podcast-Verzeichnis", directories: { fyyd: "fyyd", apple: "Apple Podcasts", podcastindex: "Podcast Index" },
    directoryHint: "Wo die Suche nach Podcasts schaut. fyyd und Apple gehen ohne Schlüssel; der Podcast Index ist ebenfalls kostenlos, braucht aber Schlüssel und Geheimnis von podcastindex.org.",
    apiKey: "Schlüssel", apiSecret: "Geheimnis", notSet: "nicht eingetragen", isSet: "eingetragen",
    news: "Nachrichten", newsSub: "RSS-Reader", manageFeeds: "Nachrichten-Feeds", addFeed: "Feed hinzufügen", feedAddress: "Adresse des Feeds (RSS oder Atom)",
    noArticles: "Noch keine Artikel.", noFeeds: "Noch kein Feed gewählt. Unter Nachrichten-Feeds suchst du dir welche aus.",
    sensors: "Funksensoren", sensorsSub: "433 MHz", sensorsWaiting: "Lausche auf Funksensoren … viele melden sich nur alle paar Minuten.",
    sensorWords: { humidity: "Feuchte", battery: "Batterie schwach", wind: "Wind", rain: "Regen", ago: "vor", channel: "Kanal" },
    ais: "Schiffe", aisSub: "Live-Karte (AIS)", shipsSeen: "Schiffe empfangen",
    timer: "Timer", timerSub: "und Stoppuhr", stopwatch: "Stoppuhr", start: "Start", stopIt: "Stopp", reset: "Zurücksetzen", cancel: "Abbrechen", ok: "OK",
    timeUp: "Die Zeit ist um",
    idleContent: "Zeigt", idleContents: { clock: "Uhr", gallery: "Galerie", weather: "Wetter", feed: "Nachrichten", spots: "DX-Cluster", verse: "Bibelvers" },
    idleContentsHint: "Schalte ein, was der Ruhebildschirm zeigen soll. Bei mehr als einem wechselt er zwischen ihnen. Die Uhr allein ist schwarz und dunkelt das Display ab; alles andere lässt es hell.",
    idleTimes: "So lange bleibt jedes", sleepHold: "Taste halten schaltet den Sleep-Timer aus.",
    idleNoLocation: "Das Wetter braucht einen Standort. Bis einer festgelegt ist, lässt der Ruhebildschirm es aus.",
    galleryFit: "Bilder", galleryFits: { whole: "ganzes Bild", smart: "leicht zoomen", fill: "Bildschirm füllen" },
    galleryPan: "Schwenk über beschnittene Bilder", galleryPans: { up: "von unten nach oben", down: "von oben nach unten", off: "aus" },
    galleryPanRange: "Schwenk zeigt", galleryPanRanges: { 80: "fast das ganze Bild (ruhig)", 100: "das ganze Bild", 50: "die mittlere Hälfte (sehr ruhig)" },
    galleryEffect: "Übergang", galleryEffects: { fade: "überblenden", slide: "wischen", flip: "blättern", zoom: "heranzoomen", mix: "abwechselnd" },
    subfoldersToo: "Unterordner", demoPictures: "Demobilder (noch kein eigener Ordner gewählt)",
    sectionPlayback: "Wiedergabe", sectionDisplay: "Anzeige", sectionContent: "Inhalte", sectionReception: "Empfang",
    sectionDevice: "Gerät und Netz", idleAfter: "Beginnt nach",
    suggestions: "Vorschläge", tiles: "Kacheln auf dem Startbildschirm", tilesHint: "Tippe eine Kachel an, um sie auszublenden oder zurückzuholen.",
    shown: "sichtbar", hiddenTile: "ausgeblendet",
    propagation: "Funkwetter", propagationSub: "Sonne, Bänder, MUF", sunspots: "Sonnenflecken", solarWind: "Sonnenwind", xray: "Röntgen",
    geomagnetic: "Erdmagnetfeld", noiseLevel: "Rauschen", bandConditions: "Kurzwellenbänder", day: "Tag", night: "Nacht",
    conditions: { good: "gut", fair: "mäßig", poor: "schlecht" }, mufHere: "MUF über", sondeAway: "km entfernt, gemessen vor",
    minutesAgo: "min", noSonde: "Keine Ionosonde in der Nähe hat zuletzt gemeldet; für die MUF muss der Standort festgelegt sein.",
    propagationCredit: "Werte und Bandbedingungen: N0NBH (hamqsl.com). MUF: KC2G aus den Ionosonden des GIRO-Netzes.",
    moon: "Mond", moonLit: "beleuchtet", nextFull: "Vollmond", nextNew: "Neumond", showMoon: "Mond", showSpace: "Funkwetter",
    sun: "Sonne", sunrise: "Aufgang", sunset: "Untergang", daylight: "Tageslänge", showSun: "Sonnenauf- und -untergang",
    sunDown: "Die Sonne geht heute nicht auf", sunUp: "Die Sonne geht heute nicht unter",
    extrasHint: "Sonne, Mond und Funkwetter erscheinen im Ruhebildschirm und in der Wetter-Kachel. Sonnenauf- und -untergang brauchen den Standort.",
    moonPhases: ["Neumond", "Zunehmende Sichel", "Erstes Viertel", "Zunehmender Mond", "Vollmond", "Abnehmender Mond", "Letztes Viertel", "Abnehmende Sichel"],
    qso: "QSO-Log", qsoSub: "Logbuch", newQso: "Neuer Eintrag", myCall: "Mein Rufzeichen", listener: "Hörer (SWL)",
    exportAdif: "Als ADIF speichern", exportCsv: "Als CSV speichern", savedTo: "Gespeichert unter", download: "Herunterladen", noQsos: "Das Log ist leer.",
    callSign: "Rufzeichen", frequencyMhz: "Frequenz (MHz)", bandLabel: "Band", modeLabel: "Betriebsart", rstSent: "RST gegeben",
    rstRcvd: "RST erhalten", rstHeard: "RST (gehört)", opName: "Name", qth: "QTH", locator: "Locator", notes: "Notizen",
    workedStation: "Arbeitete mit", timeUtc: "Zeit (UTC)", now: "jetzt", saveEntry: "Speichern", deleteEntry: "Löschen", fromReceiver: "Vom Empfänger",
    survey: "Funk-Analyse", surveySub: "Was ist auf Sendung?", surveyIntro: "Durchläuft einen Bereich immer wieder über die gewählte Zeit und berichtet, was auf Sendung war: was kommt und geht (da funkt jemand), was dauernd da ist, und schmale Träger, die nach Störung aussehen. Belegt den SDR-Stick; was darüber lief, wird beendet.",
    surveyRange: "Bereich", surveyTime: "Dauer", oneSweep: "ein Durchlauf", startSurvey: "Analyse starten", surveyRunning: "Analyse läuft",
    sweepsDone: "Durchläufe", saveReport: "Bericht speichern", newSurvey: "Neue Analyse", lastReport: "Letzter Bericht",
    surveyRanges: { all: "Alles", hf: "Kurzwelle (0,5–30 MHz)", vhf: "VHF (30–300 MHz)", uhf: "UHF (300–1000 MHz)", air: "Flugfunk", "2m": "2 m", "70cm": "70 cm", pmr: "PMR446" },
    centresTitle: "Wo Aktivität zu erwarten ist", nowAndThen: "Zeitweise auf Sendung (da funkt jemand)",
    suspectsTitle: "Schmal und dauernd da, wo sonst gesprochen wird (mögliche Störung)", steadyTitle: "Dauernd da (Rundfunk, Datenstrecken)",
    ghostsLeftOut: "{n} Signale wurden weggelassen, weil der Empfänger sie selbst erzeugt hat.",
    alwaysCarrier: "dauernd belegt (ein Träger?)", fewSweeps: "Bei so wenigen Durchläufen lässt sich kaum unterscheiden, was kommt und geht und was dauernd da ist: mehr Zeit oder einen kleineren Bereich wählen.",
    bandsTitle: "Bänder", quiet: "ruhig", activeIn: "aktiv in", ofSweeps: "% der Durchläufe", overNoise: "dB über Rauschen",
    occupiedShare: "% belegt", signalsWord: "Signale", alwaysWord: "dauernd da", noneFound: "Nichts gefunden.", tapToListen: "Tippe eine Zeile an, um dort zu hören.",
    surveySummary: "{signals} Signale in {sweeps} Durchläufen über {seconds} s, Schrittweite {slice} kHz",
    spots: "Funkaktivität", spotsSub: "DX-Cluster, POTA", dxCluster: "DX-Cluster", allBands: "Alle Bänder", staleSince: "nicht aktualisiert seit",
    feedGroups: { news: "Nachrichten", tech: "Technik und Raumfahrt", radio: "Funk" }, serviceGone: "RadioKiosk antwortet nicht. Läuft der Dienst?",
    music: "Musik", musicSub: "Eigene Dateien", playAll: "Alles abspielen", shuffled: "Zufällig", noMusic: "In diesem Ordner liegt keine Musik.",
    musicFolder: "Musikordner", musicMissing: "Der Musikordner lässt sich nicht öffnen – fehlt der Stick oder der Netzwerkordner?",
    audiobooks: "Hörbücher", audiobooksSub: "LibriVox, frei", myBooks: "Meine Bücher", keepBook: "Merken", keptBook: "Gemerkt",
    noBooks: "Noch kein Buch gemerkt. Diese werden am meisten gehört:", noChapters: "Dieses Buch hat keine abspielbaren Kapitel.",
    satellites: "Satelliten", satellitesSub: "Überflüge", passNow: "gerade am Himmel", highest: "bis", passIn: "in",
    noPasses: "Kein Überflug in den nächsten 24 Stunden.", orbitsOld: "Bahndaten sind {n} Stunden alt",
    compass: ["N", "NO", "O", "SO", "S", "SW", "W", "NW"],
    aprs: "APRS", aprsSub: "Positionen per Funk", aprsSeen: "Stationen empfangen", weatherAlerts: "Amtliche Warnungen (Wetter, Bevölkerungsschutz)", until: "bis",
    verse: "Bibelvers", verseIntro: "Ein Vers für jeden Tag im Ruhebildschirm, derselbe, den das Bible Verse Widget zeigt. Einschalten unter Ruhebildschirm › Zeigt.",
    verseSource: "Quelle", verseSources: { list: "Kuratierte Liste", losungen: "Herrnhuter Losungen" },
    verseTranslation: "Übersetzung", verseTranslations: { auto: "wie die Oberfläche", de: "Deutsch (Luther 1912)", en: "English (WEB)", es: "Español (RVR 1909)" },
    verseReference: "Stelle anzeigen",
    losungenHow: "Die Losungen gehören nicht zu RadioKiosk. Lade die Jahresdatei (XML) unter losungen.de/digital herunter, wo du die Nutzungsbedingungen akzeptierst, und spiele sie hier ein: von einem anderen Gerät über dessen Browser oder aus einem Ordner dieses Rechners, etwa von einem USB-Stick. Bis dahin erscheint die kuratierte Liste.",
    losungenPhone: "Am einfachsten mit dem Handy oder Laptop, auf dem die Datei heruntergeladen wurde: dort im Browser diese Adresse öffnen, zu Einstellungen › Bibelvers gehen und „Datei von diesem Gerät einspielen“ antippen.",
    losungenPhoneOn: "Die Fernbedienung ist an, die Adresse funktioniert also jetzt.", losungenPhoneOff: "Dafür zuerst die Fernbedienung einschalten: Einstellungen › Gerät und Netz.",
    losungenThere: "Eingespielt:", losungenMissing: "Noch keine Datei eingespielt für", losungenUpload: "Datei von diesem Gerät einspielen",
    losungenFolder: "Aus einem Ordner dieses Rechners einspielen", losungenImported: "Losungen eingespielt für",
    theme: "Design", themes: { dark: "dunkel", light: "hell" },
    media: "Online-Medien", mediaSub: "über yt-dlp", mediaKept: "Gemerkt", mediaSearch: "Suchwörter oder eine Adresse", mediaLive: "live",
    mediaOpening: "yt-dlp sucht den Stream …", mediaNoneKept: "Noch nichts gemerkt. Der Stern neben einem Titel merkt ihn hier, der Stern neben dem Suchfeld die Suche.",
    mediaMissing: "yt-dlp ist nicht installiert. Es lässt sich von seinem Projekt in den eigenen Ordner von RadioKiosk holen.", mediaFetch: "yt-dlp holen",
    mediaRenew: "yt-dlp erneuern", mediaHint: "Die Kachel Online-Medien findet und öffnet ihre Titel mit dem Programm yt-dlp und spielt deren Ton. Die Seiten, die es liest, ändern sich oft: Spielen Titel nicht mehr, hier yt-dlp erneuern. Die neueste Version wird von seinem Projekt in den eigenen Ordner von RadioKiosk geholt.",
    about: "ca.", dayBefore: "Vorgestern", testTone: "Testton", sides: { left: "links", right: "rechts", both: "beide" },
    calendar: "Kalender", calendarSub: "Was als Nächstes kommt", calendarAdd: "Kalender hinzufügen", calendarManage: "Kalender", calendarRefresh: "Neu abrufen",
    calendarName: "Name des Kalenders", calendarAddress: "Seine Adresse (iCal, https://… oder webcal://…)", calendarRemove: "Nicht mehr lesen:",
    calendarEmpty: "Nichts in den nächsten Wochen.",
    calendarIntro: "Zeigt die Termine von Kalendern, die woanders geführt werden: ein Google- oder Apple-Kalender, der Abfallkalender der Gemeinde, Schulferien, ein Verein. Jeder davon bietet eine Adresse zum Abonnieren an (iCal). Die Kalender werden nur gelesen, nie verändert.",
    calendarHint: "Die Adresse ist lang: Am einfachsten gibst du sie vom Handy oder PC über die Fernbedienung ein. Der Stern entfernt einen Kalender.",
    smart: "Smart Home", smartSub: "Schalter und Werte", smartKinds: { switch: "Schalter", field: "Wert" }, smartDone: "ausgeführt", smartDo: "Ausführen",
    smartAddSwitch: "Schalter hinzufügen", smartAddField: "Wert hinzufügen", smartEdit: "Ändern", smartDoneEditing: "Fertig", smartEditHint: "Tippe einen Eintrag an, um ihn zu ändern oder zu löschen.",
    smartName: "Name", smartAddress: "Adresse (http://…)", smartMethod: "Aufruf mit", smartBody: "Mitgeschickt (Text oder JSON)", smartAsk: "Vorher nachfragen", smartPath: "Wert in der Antwort (z. B. state)",
    smartUnit: "Einheit", smartToken: "Zugangs-Token",
    smartIntro: "Für alles, was in deinem Netz erreichbar ist: Ein Schalter ruft beim Antippen eine Adresse auf (ein Webhook von Home Assistant, ioBroker oder Node-RED, eine Shelly- oder Tasmota-Steckdose); ein Wert zeigt, was eine Adresse antwortet, zum Beispiel eine Temperatur.",
    smartSwitchHint: "Ein Schalter ruft beim Antippen seine Adresse auf. Für einen Webhook von Home Assistant: http://homeassistant.local:8123/api/webhook/NAME, Aufruf mit POST. „Vorher nachfragen“ passt zu einem Garagentor.",
    smartFieldHint: "Ein Wert zeigt die Antwort seiner Adresse und wird jede halbe Minute neu geholt. Ist die Antwort JSON, nenne den Wert darin, mit Punkten für Tieferliegendes (state, attributes.temperature). Ein Zugangs-Token wird als „Authorization: Bearer …“ mitgeschickt, wie Home Assistant es verlangt.",
    alertRead: "Gelesen", alertTone: "Ton bei extremen Warnungen", alertLevels: { minor: "Hinweis", moderate: "Warnung", severe: "Schwere Warnung", extreme: "Extreme Warnung" },
    tickerSetting: "Schlagzeile oder Wetter in der Kopfzeile",
    hamTiles: "Funk-Hobby", hamHint: "Flugzeuge, Schiffe, Funksensoren, APRS, Funkwetter, DX-Cluster, Satelliten, QSO-Log, Funk-Analyse und die Experten-Empfänger. Eine Kachel, deren Programm nicht installiert ist, bleibt weg.",
    mediaSearches: "Gemerkte Suchen", mediaTitles: "Gemerkte Titel", paused: "Pausiert", mediaKeepSearch: "Suche merken", mediaDating: "Datum lädt …",
    tileSize: "Kacheln", bar: "Untere Leiste", barSizes: { small: "klein", medium: "mittel", large: "groß" },
    idle: "Ruhebildschirm", keyboard: "Bildschirmtastatur", keyboardModes: { auto: "automatisch", on: "an", off: "aus" },
    bluetooth: "Bluetooth", btSub: "Lautsprecher und Handy", btVisible: "Handy verbinden lassen", btVisibleFor: "Sichtbar für",
    btPhoneHint: "Wähle danach dieses Gerät in den Bluetooth-Einstellungen des Handys und spiele Musik ab.",
    btScan: "Lautsprecher suchen", btScanning: "Suche…", btConnected: "verbunden", btPaired: "gekoppelt", btNew: "neu",
    seconds: "s",
    version: "Version", receiverSetting: "Womit UKW und Empfänger hören",
    receiverIntro: "Der SDR-Stick liefert nur rohe Funkdaten. Ein Programm auf diesem Rechner macht daraus Ton. RadioKiosk hat zwei davon:",
    engineName: "Eigener Empfänger", engineSub: "in RadioKiosk eingebaut",
    enginePoints: ["+Stereo", "+Sendername und Radiotext (RDS)", "+Wasserfall", "+stimmt ohne Pause um", "-braucht mehr Rechenleistung"],
    rtlName: "rtl_fm", rtlSub: "klassisches Programm aus dem rtl-sdr-Paket",
    rtlPoints: ["-Mono", "-kein Sendername, kein Radiotext", "-kein Wasserfall", "-kurze Pause bei jedem Umstimmen", "+schont den Prozessor"],
    loadNow: "Auf diesem Rechner braucht der eigene Empfänger {n} % eines Prozessorkerns.",
    loadRule: "Automatisch nimmt ihn bis {n} % (die Marke), darüber rtl_fm.",
    loadNone: "Der eigene Empfänger kann hier nicht laufen (NumPy oder die Bibliothek des Sticks fehlt), deshalb läuft rtl_fm.",
    runsWith: "läuft mit", choiceAuto: "Automatisch",
    wmo: { 0: "Klar", 1: "Überwiegend klar", 2: "Teils bewölkt", 3: "Bedeckt", 45: "Nebel", 51: "Nieselregen", 61: "Regen",
           66: "Gefrierender Regen", 71: "Schnee", 80: "Schauer", 85: "Schneeschauer", 95: "Gewitter" },
    fmScanning: "Suche Sender im Band…", fmFound: "Gefunden", fmSaved: "Gespeichert",
    enterFrequency: "Bis 1750: MHz · ab 2000: kHz",
    relevel: "Gemerkte Verstärkung zurücksetzen",
    relevelHint: "Die Verstärkung regelt sich selbst und wird je Band gemerkt. Nach Antennen- oder Standortwechsel zurücksetzen.",
    kinds: { analog: "Klinke / eingebaut", usb: "USB", bluetooth: "Bluetooth", hdmi: "HDMI" },
  },
};
// English unless switched under Settings
const lang = STRINGS[pref("lang", "en")] ? pref("lang", "en") : "en";
const t = STRINGS[lang];

// The service reports problems in English; these are their German counterparts.
const MESSAGES_DE = [
  [/^the SDR stick hung and was restarted.*$/, "Der SDR-Stick hing und wurde neu gestartet – bitte noch einmal versuchen"],
  [/^the SDR stick does not respond$/, "Der SDR-Stick reagiert nicht"],
  [/^nothing is playing$/, "Es läuft gerade nichts"],
  [/^the scan needs the own receiver$/, "Der Suchlauf braucht den eigenen Empfänger"],
  [/^could not connect to this network.*$/, "Verbindung mit diesem Netz fehlgeschlagen – falsches Passwort?"],
  [/^update failed: the new version needs the package (.+), run the installer again$/, "Aktualisierung abgebrochen: Der neuen Version fehlt das Paket $1 – bitte den Installer noch einmal ausführen"],
  [/^update failed: the new version does not start on this computer$/, "Aktualisierung abgebrochen: Die neue Version startet auf diesem Rechner nicht. Die bisherige läuft weiter"],
  [/^update failed: the new version could not be unpacked$/, "Aktualisierung abgebrochen: Die neue Version ließ sich nicht entpacken"],
  [/^update failed: an update is already running$/, "Es läuft bereits eine Aktualisierung"],
  [/^a note needs some text$/, "Eine Notiz braucht etwas Text"],
  [/^this is not a picture$/, "Das ist kein Bild"],
  [/^this picture is too large$/, "Dieses Bild ist zu groß (mehr als 40 MB)"],
  [/^this is not a picture of the gallery$/, "Das ist kein Bild der Galerie"],
  [/^this video cannot be read$/, "Dieses Video lässt sich nicht lesen"],
  [/^this video is too large$/, "Dieses Video ist zu groß (mehr als 2 GB)"],
  [/^this video takes too long to convert$/, "Dieses Video zu wandeln dauert zu lange"],
  [/^ffmpeg is not installed$/, "ffmpeg ist nicht installiert"],
  [/^the demo pictures belong to RadioKiosk and stay$/, "Die Beispielbilder gehören zu RadioKiosk und bleiben"],
  [/^a reminder needs some text$/, "Eine Erinnerung braucht etwas Text"],
  [/^this is not a date$/, "Das ist kein Datum"],
  [/^this is not a time of day$/, "Das ist keine Uhrzeit"],
  [/^this is not a date and time$/, "Das ist kein Datum mit Uhrzeit"],
  [/^unknown time zone$/, "Unbekannte Zeitzone"],
  [/^the clock is set from the network.*$/, "Die Uhr wird aus dem Internet gestellt; schalte das aus, um sie von Hand zu stellen"],
  [/^this user may not set the system clock.*$/, "Dieser Benutzer darf die Systemuhr nicht stellen – bitte den Installer noch einmal ausführen, der erlaubt es"],
  [/^update failed: files of this copy were changed by hand$/, "Aktualisierung abgebrochen: Dateien dieser Kopie wurden von Hand geändert"],
  [/^update failed: this is not an installed copy$/, "Diese Kopie wurde nicht vom Installer eingerichtet und aktualisiert sich nicht selbst"],
  [/^update failed: GitHub does not answer right now$/, "GitHub antwortet gerade nicht – später noch einmal versuchen"],
  [/^update failed.*$/, "Aktualisierung fehlgeschlagen – besteht eine Internetverbindung?"],
  [/^this computer has too little memory for that program$/, "Dieser Rechner hat zu wenig Arbeitsspeicher für dieses Programm"],
  [/^no data from the SDR stick.*$/, "Der SDR-Stick liefert keine Daten – falls das anhält, neu einstecken"],
  [/^cannot open the SDR stick.*$/, "Der SDR-Stick lässt sich nicht öffnen – nutzt ihn ein anderes Programm?"],
  [/^the SDR stick stopped delivering data.*$/, "Der SDR-Stick liefert keine Daten mehr – bitte neu einstecken"],
  [/^the receiver stopped unexpectedly$/, "Der Empfänger wurde unerwartet beendet"],
  [/^weak reception \(SNR (.+) dB\)$/, "Schwacher Empfang (Signalabstand $1 dB)"],
  [/^reception on block (.+) is too weak$/, "Der Empfang auf Block $1 ist zu schwach"],
  [/^this computer does not let RadioKiosk change that setting$/, "Dieser Rechner lässt RadioKiosk diese Einstellung nicht ändern"],
  [/^no Wi-Fi connection$/, "Keine WLAN-Verbindung"],
  [/^this folder cannot be opened$/, "Dieser Ordner lässt sich nicht öffnen"],
  [/^propagation data unreachable$/, "Die Funkwetter-Daten sind nicht erreichbar"],
  [/^a call sign is needed$/, "Ein Rufzeichen fehlt"],
  [/^the frequency must be a number in MHz$/, "Die Frequenz muss eine Zahl in MHz sein"],
  [/^rtl_power could not open the SDR stick$/, "rtl_power konnte den SDR-Stick nicht öffnen"],
  [/^there is no report yet$/, "Es gibt noch keinen Bericht"],
  [/^the spots cannot be reached$/, "Die Spots sind nicht erreichbar"],
  [/^this is not a Losungen year file$/, "Das ist keine Losungen-Jahresdatei"],
  [/^there is no XML file in this archive$/, "In diesem Archiv liegt keine XML-Datei"],
  [/^no Losungen file found in this folder$/, "In diesem Ordner liegt keine Losungen-Datei"],
  [/^there is no music in this folder$/, "In diesem Ordner liegt keine Musik"],
  [/^the audiobook library cannot be reached$/, "Die Hörbuch-Bibliothek ist nicht erreichbar"],
  [/^python3-sgp4 is not installed$/, "Das Paket python3-sgp4 ist nicht installiert"],
  [/^the satellites' orbits cannot be reached$/, "Die Bahndaten der Satelliten sind nicht erreichbar"],
  [/^direwolf is not installed$/, "direwolf ist nicht installiert"],
  [/^the APRS receiver stopped unexpectedly$/, "Der APRS-Empfänger hat unerwartet aufgehört"],
  [/^a service on the internet cannot be reached$/, "Ein Dienst im Internet ist nicht erreichbar"],
  [/^internal error: (.+)$/, "Interner Fehler: $1"],
  [/^weather service unreachable.*$/, "Der Wetterdienst ist nicht erreichbar"],
  [/^station directory unreachable.*$/, "Das Senderverzeichnis ist nicht erreichbar"],
  [/^no SDR stick connected$/, "Kein SDR-Stick angeschlossen"],
  [/^this stick cannot tune to that range$/, "Dieser Stick kann diesen Bereich nicht empfangen"],
  [/^no reception on block (.+)$/, "Kein Empfang auf Block $1"],
  [/^welle-cli could not open the SDR$/, "welle-cli konnte den SDR-Stick nicht öffnen"],
  [/^welle-cli did not start$/, "welle-cli ist nicht gestartet"],
  [/^the player \(mpv\) did not start$/, "Der Abspieler (mpv) ist nicht gestartet"],
  [/^the player \(mpv\) is not running$/, "Der Abspieler (mpv) läuft nicht"],
  [/^podcast directory unreachable$/, "Das Podcast-Verzeichnis ist nicht erreichbar"],
  [/^the podcast directory refused the key$/, "Das Podcast-Verzeichnis hat den Schlüssel abgelehnt"],
  [/^the Podcast Index needs a key and a secret$/, "Der Podcast Index braucht Schlüssel und Geheimnis (Einstellungen › Podcast-Verzeichnis)"],
  [/^this feed cannot be reached$/, "Dieser Feed ist nicht erreichbar"],
  [/^this address does not deliver a feed$/, "Unter dieser Adresse gibt es keinen Feed"],
  [/^rtl_433 could not open the SDR stick$/, "rtl_433 konnte den SDR-Stick nicht öffnen"],
  [/^rtl_ais could not open the SDR stick$/, "rtl_ais konnte den SDR-Stick nicht öffnen"],
  [/^no DAB stations found$/, "Keine DAB-Sender gefunden. Die Senderliste bleibt erhalten."],
  [/^invalid or missing mux.json on block (.+)$/, "Keine gültigen Daten von welle-cli auf Block $1"],
  [/^welle-cli stopped on block (.+)$/, "welle-cli wurde auf Block $1 beendet"],
  [/^DAB scan in progress$/, "DAB-Suchlauf läuft"],
  [/^unknown service$/, "Dieser Sender ist nicht mehr in der Liste – bitte den Suchlauf neu starten"],
  [/^station directory unreachable.*$/, "Das Senderverzeichnis ist nicht erreichbar"],
  [/^weather service unreachable.*$/, "Der Wetterdienst ist nicht erreichbar"],
  [/^the ADS-B decoder could not open the SDR stick$/, "Der ADS-B-Dekoder konnte den SDR-Stick nicht öffnen"],
  [/^the ADS-B decoder stopped unexpectedly$/, "Der ADS-B-Dekoder wurde unerwartet beendet"],
  [/^no ADS-B decoder installed$/, "Kein ADS-B-Dekoder installiert"],
  [/^could not connect.*$/, "Verbindung fehlgeschlagen – ist das Gerät im Kopplungsmodus?"],
  [/^nothing has been played yet$/, "Es wurde noch nichts abgespielt"],
  [/^scan timed out$/, "Der Suchlauf hat zu lange gedauert"],
  [/^mpv is not installed$/, "mpv ist nicht installiert"],
  [/^the calendar cannot be reached$/, "Der Kalender ist nicht erreichbar"],
  [/^the device did not answer$/, "Das Gerät hat nicht geantwortet"],
  [/^the device answered with error (\d+)$/, "Das Gerät hat mit Fehler $1 geantwortet"],
  [/^the answer does not have this value$/, "Die Antwort enthält diesen Wert nicht"],
  [/^a name is needed$/, "Ein Name fehlt"],
  [/^there are too many entries already$/, "Es sind schon zu viele Einträge"],
  [/^this address does not lead to a calendar$/, "Unter dieser Adresse liegt kein Kalender"],
  [/^this is not an address$/, "Das ist keine Adresse"],
  [/^there are too many calendars already$/, "Es sind schon zu viele Kalender"],
  [/^yt-dlp is not installed$/, "yt-dlp ist nicht installiert"],
  [/^yt-dlp took too long$/, "yt-dlp hat zu lange gebraucht"],
  [/^yt-dlp failed: (.*)$/, "yt-dlp ist gescheitert: $1"],
  [/^yt-dlp could not be fetched.*$/, "yt-dlp ließ sich nicht holen"],
  [/^(playback|loading) failed$/, "Die Wiedergabe ist fehlgeschlagen"],
  [/^unrecognized file format$/, "Der Sender liefert kein abspielbares Format"],
];
const say = text => {
  if (lang !== "de" || !text) return text;
  const match = MESSAGES_DE.find(([pattern]) => pattern.test(text));
  return match ? text.replace(match[0], match[1]) : text;
};
document.documentElement.lang = lang;
// band plan entries carry their names as plain text or as { de, en }
const tr = name => typeof name === "string" ? name : name[lang] || name.en;

const ICONS = {
  webradio: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  dab: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M7 8l9-5M7 14h4M16 14h.01M7 17h4"/>',
  fm: '<path d="M12 12v9M8 16a5.5 5.5 0 010-8M16 8a5.5 5.5 0 010 8M5 19a10 10 0 010-14M19 5a10 10 0 010 14"/>',
  app: '<path d="M3 17l4-9 3 6 3-10 3 8 2-3 3 8"/>',
  tuner: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 3v3M12 10V7M5.6 5.6l2 2M3 12h3M18.4 5.6l-2 2M21 12h-3"/>',
  adsb: '<path d="M12 3l2 7 7 4v2l-7-2v4l2 2v1l-4-1-4 1v-1l2-2v-4l-7 2v-2l7-4z"/>',
  music: '<circle cx="7" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path d="M10 18V5l10-2v13"/>',
  audiobooks: '<path d="M4 5a8 8 0 018 2 8 8 0 018-2v14a8 8 0 00-8 2 8 8 0 00-8-2zM12 7v14"/>',
  satellites: '<path d="M9 9l6 6M7 11l-4-4 4-4 4 4zM13 17l4 4 4-4-4-4zM14 6l4 4M5 16a4 4 0 004 4"/>',
  aprs: '<path d="M12 21s-6-5.5-6-10a6 6 0 0112 0c0 4.500-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
  podcast: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
  media: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>',
  news: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/>',
  sensors: '<path d="M10 14V5a2 2 0 014 0v9a4 4 0 11-4 0z"/><path d="M12 17v-6"/>',
  ais: '<path d="M3 17l2 4h14l2-4M5 17v-6h14v6M9 11V6h6v5M12 6V3"/>',
  notes: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h5"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  smarthome: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M12 12v3"/><path d="M9.6 13.4a3.4 3.4 0 104.8 0"/>',
  reminders: '<path d="M6 17V11a6 6 0 0112 0v6l2 2H4z"/><path d="M10 21h4"/>',
  power: '<path d="M12 3v9"/><path d="M6.3 6.8a8 8 0 1011.4 0"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 13V9M9 2h6"/>',
  alarm: '<circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.500 2M5 4L2.500 6.500M19 4l2.500 2.500M7 19l-2 2M17 19l2 2"/>',
  spots: '<path d="M12 20V10M12 10l-5 10M12 10l5 10M8.5 6.5a5 5 0 017 0M6 4a8.5 8.5 0 0112 0"/><circle cx="12" cy="9" r="1"/>',
  propagation: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  qso: '<path d="M6 3h11a2 2 0 012 2v16H8a2 2 0 01-2-2zM6 3a2 2 0 00-2 2v14M10 8h6M10 12h6M10 16h3"/>',
  survey: '<path d="M3 20h18M5 20v-4M9 20V8M13 20v-7M17 20V4M21 20v-9"/>',
  gallery: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="M21 16l-5-5-8 8"/>',
  weather: '<circle cx="8" cy="8" r="3"/><path d="M8 2v1M2 8h1M3.8 3.8l.7.7M12.2 3.8l-.7.7M8 20h9a4 4 0 000-8 6 6 0 00-11 2 3 3 0 002 6z"/>',
  bluetooth: '<path d="M7 7l10 10-5 4V3l5 4L7 17"/>',
  settings: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  star: '<path d="M12 4l2.5 5.2 5.5.8-4 4 1 5.6-5-2.7-5 2.7 1-5.6-4-4 5.5-.8z"/>',
};
const icon = name => `<svg viewBox="0 0 24 24">${ICONS[name]}</svg>`;
// where web radio stations come from: a pin for the country, a speech bubble for the language, the globe for the world
const SCOPE_ICONS = { country: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  language: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>', world: ICONS.webradio };

const $ = id => document.getElementById(id);
const view = $("view");
let state = { caps: { apps: [] }, detail: {}, backends: {}, warnings: [] };
let current = null;   // the visible view: { title, render(), onState?() }

function h(tag, props = {}, ...children) {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...children.filter(c => c != null));
  return el;
}

async function api(path, body) {
  // the service looks up place names in the language of the interface
  let response;
  try {
    response = await fetch(path, body === undefined ? { headers: { "Accept-Language": lang } } : {
      method: "POST", headers: { "Content-Type": "application/json", "Accept-Language": lang }, body: JSON.stringify(body),
    });
  } catch (e) { throw new Error(t.serviceGone); }   // the browser's own words for this help nobody
  let data;
  try { data = await response.json(); } catch (e) { data = {}; }
  if (!response.ok) throw new Error(data.error || response.statusText || `HTTP ${response.status}`);
  return data;
}

function show(v) {
  if (current && current.leave) current.leave();
  current = v;
  $("heading").textContent = v.title;
  $("version").hidden = v !== home;
  $("back").hidden = v === home;
  view.scrollTop = 0;
  // A view that cannot get its data says so instead of staying empty. Views that
  // handle their own errors never get here.
  Promise.resolve().then(() => v.render()).catch(e => {
    if (current === v) view.replaceChildren(h("p", { className: "hint", textContent: say(e.message) }));
  });
}

const hint = text => h("p", { className: "hint", textContent: text });

// A request that failed where no view was waiting for it, such as a tap on a button:
// say so for a few seconds instead of doing nothing.
let toast = null;
addEventListener("unhandledrejection", e => {
  e.preventDefault();
  if (toast) toast.remove();
  toast = h("div", { className: "toast", textContent: say((e.reason && e.reason.message) || String(e.reason)) });
  document.body.append(toast);
  const mine = toast;
  setTimeout(() => mine.remove(), 6000);
});

// Many stations list a logo that no longer exists. Such a picture is tried once: asked for again at
// every redraw, the row made room for it and closed up again each time, and the name jumped to and fro.
const brokenLogos = new Set();
function stationRow({ title, info, active, onPlay, starred, onStar, logo }) {
  const picture = logo && !brokenLogos.has(logo) ? h("img", { className: "logo", src: logo, loading: "lazy", alt: "" }) : null;
  if (picture) picture.onerror = () => { brokenLogos.add(logo); picture.remove(); };
  const row = h("div", { className: "row" + (active ? " current" : "") },
    h("button", { onclick: onPlay }, picture,
      h("span", { className: "texts" }, h("b", { textContent: title }), h("small", { textContent: info || "" }))));
  if (onStar) {
    row.append(h("button", { className: "icon star" + (starred ? " on" : ""), innerHTML: icon("star"), onclick: onStar }));
  }
  return row;
}

/* ---------- favorites ---------- */

// One list for all sources; an entry carries what its source needs to play it.
let favorites = [];
const favKey = e => `${e.kind}|` + {
  webradio: () => e.station.id, dab: () => e.sid, fm: () => Number(e.mhz).toFixed(2), tuner: () => `${e.hz}/${e.mode}`,
}[e.kind]();
const isStarred = entry => favorites.some(f => favKey(f) === favKey(entry));
async function toggleStar(entry) {
  favorites = await api("/api/favorites", entry);
  current.draw();
}

const favoritesView = {
  title: t.favorites,
  sure: false,
  render() { this.sure = false; this.draw(); },
  draw() {
    view.replaceChildren(
      ...(favorites.length ? [] : [hint(t.noFavorites)]),
      ...favorites.map((f, i) => {
        const row = stationRow({
          title: f.title, info: t.kinds2[f.kind], starred: true,
          onPlay: () => api("/api/favorites/play", f), onStar: () => toggleStar(f),
        });
        // the order here is the order on the start screen: the most loved one goes to the top
        const move = (name, label, step, off) => h("button", {
          className: "icon", innerHTML: icon(name), ariaLabel: label, disabled: off,
          onclick: async () => { favorites = await api("/api/favorites/move", { entry: f, step }); this.draw(); },
        });
        row.prepend(move("up", t.moveUp, -1, i === 0), move("down", t.moveDown, 1, i === favorites.length - 1));
        return row;
      }),
      ...(favorites.length ? [h("div", { className: "toolbar" }, h("button", {
        textContent: this.sure ? t.clearSure : t.clearAll,
        onclick: async () => {
          if (this.sure) favorites = await api("/api/favorites/clear", {});
          this.sure = !this.sure;
          this.draw();
        },
      }))] : []));
  },
};

/* ---------- on-screen keyboard ---------- */

// Every desktop brings a different on-screen keyboard, or none in kiosk mode, so the
// interface has its own. "auto" shows it on touch screens; where the system keyboard
// works well, switch it off under Settings.
// "auto" goes by what touched the screen last: a finger gets the keyboard, a mouse does not.
// Asking the browser for a "coarse pointer" is not enough; a touch screen on a desktop
// that also offers a mouse pointer answers no.
let lastPointer = matchMedia("(pointer: coarse)").matches ? "touch" : "mouse";
addEventListener("pointerdown", e => { lastPointer = e.pointerType; }, true);
const keyboardWanted = () => {
  const mode = pref("keyboard", "auto");
  return mode === "on" || (mode === "auto" && lastPointer !== "mouse");
};

const KEYS = {
  de: ["qwertzuiopü", "asdfghjklöä", "yxcvbnmß"],
  en: ["qwertyuiop", "asdfghjkl", "zxcvbnm"],
  numbers: ["1234567890", "-/:;()&@+", ".,?!'\"#_=~%"],
};

function keyboard(input, onEnter, numbers = false) {
  let shift = false;
  const el = h("div", { className: "keys" });
  const set = value => { input.value = value; input.dispatchEvent(new Event("input")); };
  const draw = () => {
    const key = (label, action, className = "") => h("button", {
      className, textContent: label, onclick: () => { action(); draw(); },
    });
    const letter = ch => {
      const out = shift ? ch.toUpperCase() : ch;
      return key(out, () => { set(input.value + out); shift = false; });
    };
    const rows = numbers ? KEYS.numbers : KEYS[lang];
    el.replaceChildren(
      h("div", { className: "key-row" }, ...[...rows[0]].map(letter)),
      h("div", { className: "key-row" }, ...[...rows[1]].map(letter)),
      h("div", { className: "key-row" },
        key("⇧", () => { shift = !shift; }, shift ? "wide on" : "wide"),
        ...[...rows[2]].map(letter),
        key("⌫", () => set(input.value.slice(0, -1)), "wide")),
      h("div", { className: "key-row" },
        key(numbers ? "abc" : "123", () => { numbers = !numbers; }, "wide"),
        key(" ", () => set(input.value + " "), "space"),
        key("OK", onEnter, "primary wide")));
  };
  draw();
  return el;
}

/* ---------- spectrum and waterfall ---------- */

const PALETTE = (() => {
  // dark blue -> cyan -> yellow -> white
  const stops = [[0, 8, 12, 40], [0.35, 20, 90, 170], [0.6, 40, 200, 200], [0.8, 250, 220, 80], [1, 255, 255, 255]];
  const colors = new Uint8ClampedArray(256 * 4);
  for (let i = 0; i < 256; i++) {
    const x = i / 255;
    const k = stops.findIndex(stop => stop[0] >= x) || 1;
    const [a, b] = [stops[k - 1], stops[k]];
    const f = (x - a[0]) / (b[0] - a[0]);
    for (let c = 0; c < 3; c++) colors[i * 4 + c] = a[c + 1] + (b[c + 1] - a[c + 1]) * f;
    colors[i * 4 + 3] = 255;
  }
  return colors;
})();

// One spectrum line from the receiver engine: header, then one byte per point (0..255 = -120..0 dBFS).
function parseSpectrum(buffer) {
  const head = new DataView(buffer);
  const flags = head.getUint8(36);
  return {
    start: head.getFloat64(0, true), span: head.getFloat64(8, true), tuned: head.getFloat64(16, true),
    snr: head.getFloat32(28, true), gain: head.getFloat32(32, true),
    stereo: !!(flags & 1), squelched: !!(flags & 2), line: new Uint8Array(buffer, 37),
  };
}

const meterText = s => [
  `${t.signal} ${Math.max(0, s.snr).toFixed(0)} dB`, `${t.gainLabel} ${s.gain.toFixed(0)} dB`,
  s.stereo ? t.stereo : null, s.squelched ? t.muted : null,
].filter(Boolean).join(" · ");

// The waterfall is off unless switched on, separately for each tile: for listening to
// the radio it is a distraction, for hunting signals it is the point.
const waterfallOn = tile => pref(`waterfall_${tile}`, "off") === "on";
const waterfallButton = (tile, redraw) => state.backends[tile] !== "engine" ? null : h("button", {
  className: waterfallOn(tile) ? "on" : "",
  textContent: `${t.waterfall}: ${waterfallOn(tile) ? t.on : t.off}`,
  onclick: () => { setPref(`waterfall_${tile}`, waterfallOn(tile) ? "off" : "on"); redraw(); },
});

// Spectrum trace on top, waterfall below. The element keeps its picture while views redraw around it.
function makeWaterfall(onTune) {
  const TRACE = 48, ROWS = 72;
  const canvas = h("canvas", { className: "waterfall", width: 1024, height: TRACE + ROWS });
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const row = ctx.createImageData(1024, 1);
  let last = null, floor = 60;
  canvas.onclick = e => {
    if (!last) return;
    const box = canvas.getBoundingClientRect();
    onTune(last.start + (e.clientX - box.left) / box.width * last.span);
  };
  return {
    el: canvas,
    push(s) {
      if (!last || last.start !== s.start || last.span !== s.span) ctx.clearRect(0, 0, 1024, TRACE + ROWS);
      last = s;
      // follow the noise floor so the colours fit weak and strong bands alike
      const sorted = Uint8Array.from(s.line).sort();
      floor += (sorted[300] - floor) * 0.1;
      const scale = v => Math.min(1, Math.max(0, (v - floor + 6) / 110));   // about 50 dB of range
      ctx.drawImage(canvas, 0, TRACE, 1024, ROWS - 1, 0, TRACE + 1, 1024, ROWS - 1);
      for (let x = 0; x < 1024; x++) {
        row.data.set(PALETTE.subarray(Math.round(scale(s.line[x]) * 255) * 4, Math.round(scale(s.line[x]) * 255) * 4 + 4), x * 4);
      }
      ctx.putImageData(row, 0, TRACE);
      ctx.clearRect(0, 0, 1024, TRACE);
      ctx.beginPath();
      for (let x = 0; x < 1024; x++) ctx.lineTo(x, TRACE - 2 - scale(s.line[x]) * (TRACE - 4));
      ctx.strokeStyle = "#93a1b3";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      const marker = (s.tuned - s.start) / s.span * 1024;
      ctx.fillStyle = "#ffb347";
      ctx.fillRect(marker - 1, 0, 2, TRACE);
    },
  };
}

// The next date of today or tomorrow in a few words, for a tile and the idle screen.
function agendaLine() {
  const next = (state.agenda || [])[0];
  if (!next) return "";
  const tomorrow = dayStart(next.start) > dayStart(Date.now());
  const time = next.all_day ? "" : " " + new Date(next.start).toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" });
  return `${tomorrow ? t.tomorrow : t.today}${time}: ${clipped(next.title)}`;
}

/* ---------- home ---------- */

// the tiles of the radio hobby, which one setting shows or hides together
const HAM_TILES = ["adsb", "ais", "sensors", "aprs", "propagation", "spots", "satellites", "qso", "survey"];

const home = {
  title: "RadioKiosk",
  render() {
    const c = state.caps;
    const sdrProblem = !c.sdr ? t.noSdr : null;
    const tile = (id, label, problem, onclick, sub) => {
      const el = h("button", {
        className: "tile" + (state.source === id ? " running" : ""), disabled: !!problem, onclick,
        innerHTML: icon(id) + `<span>${label}</span>` + (problem || sub ? `<small>${problem || sub}</small>` : ""),
      });
      el.dataset.tile = id;
      // a tile whose program is not on this computer is left out; one that only waits for the stick stays, greyed
      if (problem && problem.endsWith(t.notInstalled)) el.dataset.missing = "1";
      return el;
    };
    const hidden = [...(state.hidden_tiles || []), ...(state.ham === false ? HAM_TILES : [])];
    const favorite = f => h("button", { onclick: () => api("/api/favorites/play", f) },
      h("i", { innerHTML: icon(f.kind) }), h("span", { textContent: f.title }));
    // the favourites scroll; what belongs to the device rather than to listening stays at the right end
    const tool = (name, label, onclick) => h("button", { className: "icon", innerHTML: icon(name), ariaLabel: label, onclick });
    view.replaceChildren(
      h("div", { className: "favrow" },
        h("div", { className: "favlist" }, ...favorites.map(favorite)),
        ...(favorites.length ? [tool("star", t.manage, () => show(favoritesView))] : []),
        tool("settings", t.settings, () => show(settings)),
        ...(c.power ? [tool("power", t.powerTile, askPower)] : [])),
      h("div", { className: "tiles" }, ...[
      // what is listened to first, then what is read and looked at, then the radio hobby and the expert programs
      tile("webradio", t.webradio, c.mpv ? null : t.noMpv, () => show(webradio)),
      tile("dab", t.dab, c.dab ? sdrProblem : `welle-cli ${t.notInstalled}`, () => show(dab)),
      tile("fm", t.fm, c.fm ? sdrProblem : `librtlsdr ${t.notInstalled}`, () => show(fm)),
      tile("tuner", t.tuner, c.fm ? sdrProblem : `librtlsdr ${t.notInstalled}`, () => show(tuner), t.tunerSub),
      tile("podcast", t.podcasts, c.mpv ? null : t.noMpv, () => show(podcasts)),
      tile("music", t.music, c.mpv ? null : t.noMpv, () => show(musicView), t.musicSub),
      tile("audiobooks", t.audiobooks, c.mpv ? null : t.noMpv, () => show(audiobooksView), t.audiobooksSub),
      tile("media", t.media, c.mpv ? null : t.noMpv, () => show(mediaView), t.mediaSub),
      ...(c.bluetooth ? [tile("bluetooth", t.bluetooth, null, () => show(bluetooth), t.btSub)] : []),
      tile("news", t.news, null, () => show(news), t.newsSub),
      tile("weather", t.weather, null, () => show(weather)),
      tile("calendar", t.calendar, null, () => show(agendaView),
        (state.agenda || []).length ? agendaLine() : t.calendarSub),
      tile("gallery", t.gallery, null, () => show(galleryView), t.gallerySub),
      tile("smarthome", t.smart, null, () => show(smartView), t.smartSub),
      tile("alarm", t.alarm, null, () => show(alarm), state.alarm || t.off),
      tile("timer", t.timer, null, () => show(timerView), t.timerSub),
      tile("notes", t.notes, null, () => show(notesView), t.notesSub),
      tile("reminders", t.reminders, null, () => show(remindersView),
        (state.reminders || []).length ? `${state.reminders.length} × ${t.remDue.toLowerCase()}` : t.remindersSub),
      tile("adsb", t.adsb, c.adsb ? sdrProblem : `dump1090 ${t.notInstalled}`, () => show(adsb), t.adsbSub),
      tile("ais", t.ais, c.ais ? sdrProblem : `rtl_ais ${t.notInstalled}`, () => show(ships), t.aisSub),
      tile("sensors", t.sensors, c.sensors ? sdrProblem : `rtl_433 ${t.notInstalled}`, () => show(sensors), t.sensorsSub),
      tile("aprs", t.aprs, c.aprs ? sdrProblem : `direwolf ${t.notInstalled}`, () => show(aprsView), t.aprsSub),
      tile("propagation", t.propagation, null, () => show(propagationView), t.propagationSub),
      tile("spots", t.spots, null, () => show(spotsView), t.spotsSub),
      tile("satellites", t.satellites, null, () => show(satellitesView), t.satellitesSub),
      tile("qso", t.qso, null, () => show(qsoLog), t.qsoSub),
      tile("survey", t.survey, c.survey ? sdrProblem : `rtl_power ${t.notInstalled}`, () => show(surveyView), t.surveySub),
      ...c.apps.map(a => {
        const running = state.source === "app" && state.detail.app === a.id;
        const el = tile("app", a.name,
          !a.available ? t.notInstalled : a.too_small ? t.tooSmall : a.needs_sdr ? sdrProblem : null,
          () => running ? api("/api/stop", {}) : api(`/api/apps/${a.id}/start`, {}),
          running ? `${t.running} – ${t.quit}` : t.expert);
        el.classList.toggle("running", running);
        el.dataset.tile = a.id;
        if (state.ham === false) el.dataset.missing = "1";   // the expert programs belong to the radio hobby
        return el;
      }),
      ].filter(el => !hidden.includes(el.dataset.tile) && !el.dataset.missing)));
  },
  draw() { this.render(); },
  onState() { this.render(); },
};

/* ---------- web radio ---------- */

// Popular stations, a genre or a search, each by popularity: from the country set, in the language
// of the display, or from the whole world; sixty at a time, and more on request.
const RADIO_SCOPES = ["country", "language", "world"];
const christmasTime = (d = new Date()) => d.getMonth() === 10 || d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);
const webradio = {
  title: t.webradio,
  tab: "favorites",
  typing: false,
  results: [],
  query: "",
  genre: null,
  page: 0,
  more: false,
  country: null,
  async render() {
    if (!this.starred().length && this.tab === "favorites") this.tab = "popular";
    this.draw();
    if (this.tab === "popular" || (this.tab === "genres" && this.genre)) this.load();
    if (!this.country) {
      this.country = (await api("/api/settings").catch(() => ({}))).country || "DE";
      if (current === this) this.draw();
    }
  },
  starred() { return favorites.filter(f => f.kind === "webradio").map(f => f.station); },
  scopeKey() { return this.tab === "search" ? "radio_search_scope" : "radio_scope"; },
  scope() { return pref(this.scopeKey(), this.tab === "search" ? "world" : "country"); },
  scopeName(scope) {
    if (scope === "language") return t.scopeLanguage;
    if (scope === "world") return t.scopeWorld;
    try { return new Intl.DisplayNames([lang], { type: "region" }).of(this.country || "DE"); } catch (e) { return this.country; }
  },
  url(page) {
    const q = new URLSearchParams({ scope: this.scope(), lang, page });
    if (this.tab === "search") q.set("q", this.query);
    if (this.tab === "genres") q.set("genre", this.genre);
    return "/api/webradio/stations?" + q;
  },
  async load() {
    Object.assign(this, { results: null, error: null, page: 0, more: false });
    this.draw();
    const asked = this.url(0);
    try {
      const found = await api(asked);
      if (asked !== this.url(0)) return;   // something else was chosen meanwhile
      Object.assign(this, { results: found, more: found.length >= 60 });
    } catch (e) {
      Object.assign(this, { results: [], error: e.message });
    }
    if (current === this) this.draw();
  },
  async loadMore(button) {
    button.disabled = true;
    button.textContent = t.loading;
    const asked = this.url(this.page + 1);
    try {
      const found = await api(asked);
      if (asked !== this.url(this.page + 1)) return;
      const known = new Set(this.results.map(s => s.id));
      this.page++;
      this.results.push(...found.filter(s => !known.has(s.id)));
      this.more = found.length >= 60;
    } catch (e) { /* the button comes back for another try */ }
    if (current === this) this.draw();
  },
  draw() {
    const tabButton = (id, label = t[id]) => h("button", {
      className: this.tab === id ? "on" : "", textContent: label,
      onclick: () => {
        Object.assign(this, { tab: id, results: [], error: null, more: false, typing: id === "search" });
        if (id === "genres") this.genre = null;
        this.draw();
        if (id === "popular") this.load();
      },
    });
    const parts = [h("div", { className: "tabs" }, tabButton("favorites"), tabButton("popular"), tabButton("genres", t.genresTab), tabButton("search"))];
    // the choice of where stations come from, with its own symbol, so it is not taken for another tab
    const scopeButton = () => {
      const button = h("button", {
        className: "scope", innerHTML: `<svg viewBox="0 0 24 24">${SCOPE_ICONS[this.scope()]}</svg><span></span>`,
        onclick: () => {
          setPref(this.scopeKey(), RADIO_SCOPES[(RADIO_SCOPES.indexOf(this.scope()) + 1) % RADIO_SCOPES.length]);
          if (this.tab !== "search" || this.query) this.load(); else this.draw();
        },
      });
      button.lastChild.textContent = this.scopeName(this.scope());
      return button;
    };
    if (this.tab === "popular") parts.push(h("div", { className: "toolbar" }, scopeButton()));
    if (this.tab === "genres" && !this.genre) {
      parts.push(h("div", { className: "toolbar" }, scopeButton()),
        h("div", { className: "genres" }, ...Object.entries(t.genres).filter(([id]) => id !== "christmas" || christmasTime())
          .map(([id, name]) => h("button", { textContent: name, onclick: () => { this.genre = id; this.load(); } }))));
      const top = view.scrollTop;
      view.replaceChildren(...parts);
      view.scrollTop = top;
      return;
    }
    if (this.tab === "genres") {
      parts.push(h("div", { className: "toolbar" },
        h("button", { textContent: `‹ ${t.allGenres}`, onclick: () => { Object.assign(this, { genre: null, results: [], more: false }); this.draw(); } }),
        h("button", { className: "on grow", textContent: t.genres[this.genre] || this.genre, disabled: true }), scopeButton()));
    }
    if (this.tab === "search") {
      const input = h("input", { type: "search", value: this.query, placeholder: t.searchStations, enterKeyHint: "search" });
      const run = () => { this.query = input.value.trim(); this.typing = false; if (this.query) this.load(); else this.draw(); };
      input.oninput = () => { this.query = input.value; };
      input.onkeydown = e => { if (e.key === "Enter") run(); };
      parts.push(h("div", { className: "toolbar" }, input, h("button", { className: "primary", textContent: t.go, onclick: run })));
      if (keyboardWanted()) {
        if (this.typing) {
          input.inputMode = "none";   // keep the system keyboard away while ours is open
          view.replaceChildren(...parts, keyboard(input, run));
          return;
        }
        input.onfocus = () => { this.typing = true; this.draw(); };
      }
      parts.push(h("div", { className: "toolbar" }, scopeButton()));
    }
    const list = this.tab === "favorites" ? this.starred() : this.results;
    if (list === null) parts.push(hint(t.loading));
    else if (this.error) parts.push(hint(say(this.error)));
    else if (!list.length && this.tab === "favorites") parts.push(hint(t.noFavorites));
    else if (!list.length && (this.tab === "genres" || (this.tab === "search" && this.query))) parts.push(hint(t.noResults));
    else for (const s of list) {
      parts.push(stationRow({
        title: s.name, info: s.info,
        active: state.source === "webradio" && state.detail.id === s.id,
        onPlay: () => api("/api/webradio/play", s),
        logo: s.logo,
        starred: isStarred({ kind: "webradio", station: s }),
        onStar: () => toggleStar({ kind: "webradio", title: s.name, station: s }),
      }));
    }
    if (list && list.length && this.more && this.tab !== "favorites") {
      const more = h("button", { className: "more", textContent: t.loadMore });
      more.onclick = () => this.loadMore(more);
      parts.push(more);
    }
    const top = view.scrollTop;
    view.replaceChildren(...parts);
    view.scrollTop = top;
  },
  onState() {
    // a redraw would throw away what is being typed
    if (this.typing || (document.activeElement && document.activeElement.tagName === "INPUT")) return;
    this.draw();
  },
};

/* ---------- DAB+ ---------- */

const dab = {
  title: t.dab,
  services: [],
  slides: [],
  channels: [],
  picking: false,
  async render() {
    ({ services: this.services, slides: this.slides, channels: this.channels } = await api("/api/dab/services"));
    this.draw();
  },
  draw() {
    const scan = state.source === "dab" && state.detail.scan;
    const signal = state.source === "dab" && state.detail.signal;
    const parts = [h("div", { className: "toolbar" },
      h("button", { textContent: t.scan, disabled: !!scan, onclick: () => api("/api/dab/scan", {}) }),
      h("button", { textContent: t.dabBlock, disabled: !!scan, className: this.picking ? "on" : "",
        onclick: () => { this.picking = !this.picking; this.draw(); } }),
      // reception of the playing station: bars, and the signal-to-noise ratio for aligning the antenna
      signal ? h("div", { className: `signal l${signal.level}` },
        h("span", { textContent: signal.level ? `${t.reception} ${signal.snr} dB` : t.noSignal }),
        h("i"), h("i"), h("i"), h("i")) : null)];
    // the picture the playing station sends along (cover, logo, programme info)
    if (state.source === "dab" && state.detail.slide) {
      if (!this.slides.includes(state.detail.sid)) this.slides.push(state.detail.sid);
      parts.push(h("img", { className: "slide", alt: "", src: `/api/dab/slide/${state.detail.sid}?v=${state.detail.slide}` }));
    }
    if (scan) parts.push(hint(`${t.scanning} ${scan.channel} · ${scan.found} ${t.found}`));
    else if (this.picking) {
      parts.push(hint(t.dabPick), h("div", { className: "toolbar", style: "flex-wrap:wrap" },
        ...this.channels.map(channel => h("button", { textContent: channel, onclick: async () => {
          this.picking = false;
          await api("/api/dab/scan", { channel });
        } }))));
    } else if (!this.services.length) parts.push(hint(t.noServices));
    else for (const s of this.services) {
      parts.push(stationRow({
        title: s.name, info: `${s.ensemble} · ${s.channel}`,
        logo: this.slides.includes(s.sid) ? `/api/dab/slide/${s.sid}` : null,
        active: state.source === "dab" && state.detail.sid === s.sid,
        onPlay: () => api("/api/dab/play", { sid: s.sid }),
        starred: isStarred({ kind: "dab", sid: s.sid }),
        onStar: () => toggleStar({ kind: "dab", title: s.name, sid: s.sid }),
      }));
    }
    const top = view.scrollTop;
    view.replaceChildren(...parts);
    view.scrollTop = top;
  },
  wasScanning: false,
  onState() {
    const scanning = !!(state.source === "dab" && state.detail.scan);
    if (scanning) this.picking = false;
    if (this.wasScanning && !scanning) this.render(); else this.draw();
    this.wasScanning = scanning;
  },
};

/* ---------- FM ---------- */

const fm = {
  title: t.fm,
  mhz: 98.5,
  stations: [],
  names: {},
  sound: "auto",
  meter: h("p", { className: "label meter" }),
  fall: null,
  onSpectrum(s) {
    this.fall.push(s);
    this.meter.textContent = meterText(s);
  },
  async render() {
    this.fall = this.fall || makeWaterfall(hz => this.tune(Math.round(hz / 1e5) / 10));
    [this.stations, this.names, { fm_stereo: this.sound }] = await Promise.all(
      [api("/api/fm/stations"), api("/api/fm/names"), api("/api/settings")]);
    if (state.source === "fm" && state.detail.mhz) this.mhz = state.detail.mhz;
    this.draw();
  },
  tune(mhz) {
    this.mhz = Math.round(Math.min(108, Math.max(87.5, mhz)) * 100) / 100;
    this.draw();
    // several quick taps should retune the stick once, not once per tap
    clearTimeout(this.timer);
    // with the waterfall on, the receiver watches a wide band; without, only the station
    this.timer = setTimeout(() => api("/api/fm/tune", { mhz: this.mhz, waterfall: waterfallOn("fm") }), 400);
  },
  draw() {
    const scanning = state.source === "fm" && state.detail.scan;
    const step = (label, delta) => h("button", { textContent: label, onclick: () => this.tune(this.mhz + delta) });
    const chips = (label, list) => list.length ? [
      h("p", { className: "label", textContent: label }),
      h("div", { className: "chips" }, ...list.map(mhz => h("button", {
        className: mhz === this.mhz ? "on" : "", onclick: () => this.tune(mhz),
        textContent: this.names[mhz.toFixed(1)] ? `${this.names[mhz.toFixed(1)]} · ${mhz.toFixed(1)}` : mhz.toFixed(1),
      }))),
    ] : [];
    const name = this.names[this.mhz.toFixed(1)];
    const entry = { kind: "fm", mhz: this.mhz, title: (name ? `${name} · ` : "") + `${this.mhz.toFixed(2)} MHz` };
    const saved = isStarred(entry);
    view.replaceChildren(
      h("div", { className: "dial", innerHTML: `${this.mhz.toFixed(2)} <small>MHz</small>` }),
      ...(state.backends.fm === "engine" ? [this.meter, waterfallOn("fm") ? this.fall.el : null] : []).filter(Boolean),
      h("div", { className: "steps" }, step("− 1", -1), step("− 0.1", -0.1), step("+ 0.1", 0.1), step("+ 1", 1)),
      h("div", { className: "toolbar wrap" },
        h("button", { className: "primary", textContent: "▶", onclick: () => this.tune(this.mhz) }),
        h("button", {
          textContent: saved ? t.remove : t.save,
          onclick: () => toggleStar(entry),
        }),
        h("button", { textContent: t.scan, disabled: !!scanning, onclick: () => api("/api/fm/scan", {}) }),
        waterfallButton("fm", () => (state.source === "fm" ? this.tune(this.mhz) : this.draw())),
        state.backends.fm !== "engine" ? null : h("button", {
          textContent: `${t.sound}: ${t.soundModes[this.sound]}`,
          onclick: () => {
            const modes = Object.keys(t.soundModes);
            this.sound = modes[(modes.indexOf(this.sound) + 1) % modes.length];
            this.draw();
            api("/api/fm/stereo", { mode: this.sound });
          },
        }),
      ),
      ...(scanning ? [hint(t.fmScanning)] : []),
      ...chips(t.fmSaved, favorites.filter(f => f.kind === "fm").map(f => f.mhz).sort((a, b) => a - b)),
      ...chips(t.fmFound, this.stations.map(s => s.mhz)),
    );
  },
  wasScanning: false,
  onState() {
    const scanning = !!(state.source === "fm" && state.detail.scan);
    if (this.wasScanning && !scanning) this.render(); else if (scanning !== this.wasScanning) this.draw();
    this.wasScanning = scanning;
  },
};

/* ---------- receiver (free tuning) ---------- */

const MODE_NAMES = { nfm: "FM", wfm: "WFM", am: "AM", usb: "USB", lsb: "LSB" };
const SQUELCH_LEVELS = [0, 3, 6, 10, 15];   // dB above the noise floor
const ZOOMS = [1, 4, 16, 64];
const formatHz = hz => hz < 30e6
  ? `${(hz / 1e3).toFixed(1)} <small>kHz</small>` : `${(hz / 1e6).toFixed(4)} <small>MHz</small>`;

const tuner = {
  title: t.tuner,
  bands: [],
  get favorites() {
    return favorites.filter(f => f.kind === "tuner").map(f => ({ hz: f.hz, mode: f.mode, name: f.title }));
  },
  band: null,      // null shows the band list
  entry: null,     // digits typed on the number pad, null when it is closed
  hz: 145500000, mode: "nfm", squelch: 0, zoom: 1, label: "",
  meter: h("p", { className: "label meter" }),
  fall: null,
  onSpectrum(s) {
    this.fall.push(s);
    this.meter.textContent = meterText(s);
  },
  async render() {
    this.fall = this.fall || makeWaterfall(hz => {
      const step = this.band ? this.band.step : 1000;
      this.tune(Math.round(hz / step) * step);
    });
    this.bands = await api("/api/tuner/bands");
    this.draw();
  },
  back() {
    if (this.entry !== null) this.entry = null;
    else if (this.band) this.band = null;
    else return false;
    this.draw();
    return true;
  },
  broadcasts: null,   // stations from the schedule, shown below the shortwave bands
  // hours of the schedule are UTC; the list shows them in local time
  hours(times) {
    const local = hhmm => new Date(Date.UTC(2000, 0, 1, Math.floor(hhmm / 100) % 24, hhmm % 100) - new Date().getTimezoneOffset() * 60e3)
      .toISOString().slice(11, 16);
    return times.map(([start, stop, days]) => (start === 0 && stop === 2400 ? "0–24" : `${local(start)}–${local(stop)}`) +
      (days ? ` (${days})` : "")).join(", ");
  },
  open(band, preset) {
    this.band = band;
    if (band.id === "sw") {
      api("/api/tuner/broadcasts").then(found => { this.broadcasts = found; if (current === this && this.band === band) this.draw(); })
        .catch(() => {});   // without the schedule the bands alone are shown
    }
    this.squelch = band.squelch || 0;
    this.select(preset || band.presets.find(p => p.hz === band.first) || band.presets[0]);   // lists start at their lowest band, listening where there is most to hear
  },
  select(preset) {
    this.tune(preset.hz, preset.mode || this.band.mode, preset.name ? tr(preset.name) : "");
  },
  onair: [],
  // every channel between the band's lowest and highest preset, or just the presets if that is too many
  channels() {
    const all = this.band.presets.map(p => p.hz), step = this.band.step;
    const low = Math.min(...all), high = Math.max(...all), count = Math.round((high - low) / step) + 1;
    return count <= 240 ? Array.from({ length: count }, (_, i) => low + i * step) : all;
  },
  scan() {
    const scanning = state.source === "tuner" && state.detail.scan;
    if (scanning) return this.tune(this.hz, this.mode, this.label);   // tuning by hand ends the scan
    clearTimeout(this.timer);
    // broadcasters never stop talking: there the scan looks for the next station above and ends on it
    const seek = this.mode !== "nfm", all = this.channels(), next = all.findIndex(hz => hz > this.hz);
    const channels = seek && next > 0 ? [...all.slice(next), ...all.slice(0, next)] : all;
    this.scanning = true;
    api("/api/tuner/scan", { channels, mode: this.mode, squelch: this.squelch || 6, seek, back: this.hz,
      waterfall: waterfallOn("tuner") }).catch(e => { this.error = e.message; this.draw(); });
  },
  async loadOnAir() {
    // the schedule only covers long, medium and shortwave; in the amateur and CB lists it would bury the channels
    const listed = this.band && !["ham-hf", "cb"].includes(this.band.id);
    this.onair = listed && this.hz < 30e6 && this.mode !== "nfm" ? await api(`/api/tuner/onair?hz=${this.hz}`).catch(() => []) : [];
    if (current === this && this.band) this.draw();
  },
  tune(hz, mode = this.mode, label = "") {
    Object.assign(this, { hz: Math.round(Math.min(1.75e9, Math.max(1e5, hz))), mode, label, error: null });
    this.draw();
    clearTimeout(this.onairTimer);
    this.onairTimer = setTimeout(() => this.loadOnAir(), 900);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => api("/api/tuner/tune",
      { hz: this.hz, mode: this.mode, squelch: this.mode === "nfm" ? this.squelch : 0, zoom: this.zoom, label: this.label,
        waterfall: waterfallOn("tuner") }), 400);
  },
  draw() {
    $("heading").textContent = this.band ? tr(this.band.name) : this.title;
    if (this.entry !== null) return this.drawPad();
    if (!this.band) return this.drawBands();
    const isFavorite = this.favorites.some(f => f.hz === this.hz && f.mode === this.mode);
    const step = (label, factor) => h("button", { textContent: label, onclick: () => this.tune(this.hz + factor * this.band.step) });
    // the schedule's lists frame what is on the air near the tuned frequency: German and English first
    const scheduled = names => (this.band.id === "sw" && this.broadcasts ? names : []).flatMap((group, i) => {
        const rows = this.broadcasts[group] || [];
        return rows.length ? [
          h("p", { className: "label", textContent: t.broadcastGroups[group] }), ...(i || names.length < 2 ? [] : [hint(t.broadcastsHint)]),
          ...rows.map(e => {
            const row = stationRow({
              title: e.station, active: e.khz * 1000 === this.hz, onPlay: () => this.tune(e.khz * 1000, "am", e.station),
              info: [e.now ? t.onNow : "", `${e.khz} kHz`, group === "german" ? "" : e.language, this.hours(e.times)].filter(Boolean).join(" · "),
            });
            row.classList.add("tall");
            row.classList.toggle("onair", e.now);
            return row;
          }),
        ] : [];
      });
    const top = view.scrollTop;
    view.replaceChildren(
      h("div", { className: "dial", innerHTML: formatHz(this.hz), onclick: () => { this.entry = ""; this.draw(); } }),
      ...(state.backends.tuner === "engine" ? [this.meter, waterfallOn("tuner") ? this.fall.el : null] : []).filter(Boolean),
      h("div", { className: "steps five" }, ...Object.keys(MODE_NAMES).map(m => h("button", {
        className: m === this.mode ? "on" : "", textContent: MODE_NAMES[m], onclick: () => this.tune(this.hz, m, this.label),
      }))),
      h("div", { className: "steps" }, step("◀◀", -10), step("◀", -1), step("▶", 1), step("▶▶", 10)),
      h("div", { className: "toolbar wrap" },
        h("button", {
          className: "star" + (isFavorite ? " on" : ""), innerHTML: icon("star"),
          onclick: () => toggleStar({
            kind: "tuner", hz: this.hz, mode: this.mode, squelch: this.mode === "nfm" ? this.squelch : 0,
            title: this.label || formatHz(this.hz).replace(/<\/?small>/g, ""),
          }),
        }),
        this.mode === "nfm" ? h("button", {
          textContent: `${t.squelch}: ${this.squelch ? this.squelch + " dB" : t.off}`,
          onclick: () => {
            this.squelch = SQUELCH_LEVELS[(SQUELCH_LEVELS.indexOf(this.squelch) + 1) % SQUELCH_LEVELS.length];
            this.tune(this.hz, this.mode, this.label);
          },
        }) : null,
        state.backends.tuner !== "engine" || this.band.presets.length < 2 ? null : h("button", {
          className: state.source === "tuner" && state.detail.scan ? "on" : "",
          textContent: state.source === "tuner" && state.detail.scan ? t.stopScan : t.scanChannels,
          onclick: () => this.scan(),
        }),
        waterfallButton("tuner", () => this.tune(this.hz, this.mode, this.label)),
        state.backends.tuner !== "engine" || !waterfallOn("tuner") ? null : h("button", {
          textContent: `${t.zoom} ×${this.zoom}`,
          onclick: () => {
            this.zoom = ZOOMS[(ZOOMS.indexOf(this.zoom) + 1) % ZOOMS.length];
            this.tune(this.hz, this.mode, this.label);
          },
        }),
      ),
      ...(this.error ? [hint(say(this.error))] : []),
      ...this.band.presets.flatMap((p, i, all) => {
        const row = stationRow({
          title: tr(p.name), active: p.hz === this.hz, onPlay: () => this.select(p),
          info: [formatHz(p.hz).replace(/<\/?small>/g, ""), MODE_NAMES[p.mode || this.band.mode], p.note && tr(p.note)].filter(Boolean).join(" · "),
        });
        row.classList.toggle("tall", Boolean(p.note));   // a note may take a second line
        const heading = p.group && tr(p.group) !== tr((all[i - 1] || {}).group || "");
        return heading ? [h("p", { className: "label", textContent: tr(p.group) }), row] : [row];
      }),
      ...scheduled(["german", "english"]),
      ...(this.onair.length ? [h("p", { className: "label", textContent: t.onAir })] : []),
      ...this.onair.map(e => stationRow({
        title: e.station, info: `${e.khz} kHz · ${e.language}${e.target ? " → " + e.target : ""}`,
        active: e.khz * 1000 === this.hz, onPlay: () => this.tune(e.khz * 1000, "am", e.station),
      })),
      ...scheduled(["others"]),
    );
    view.scrollTop = top;
  },
  onState() {
    // while the service scans, the display follows it
    const scanning = state.source === "tuner" && state.detail.scan;
    // the channel a station search ended on comes with the scan already over
    if (this.band && state.source === "tuner" && (scanning || this.scanning) && state.detail.hz !== this.hz) {
      this.hz = state.detail.hz;
      this.label = "";
      if (!scanning) this.loadOnAir();
    }
    if (state.source === "tuner" && state.detail.hz) this.scanning = scanning;
    if (this.band && this.entry === null) this.draw();
  },
  drawBands() {
    const custom = { id: "custom", name: t.favorites, mode: "nfm", step: 12500, presets: this.favorites };
    view.replaceChildren(
      ...(this.favorites.length ? [stationRow({
        title: t.favorites, info: this.favorites.map(f => f.name || formatHz(f.hz).replace(/<\/?small>/g, "")).join(" · "),
        onPlay: () => this.open(custom),
      })] : []),
      ...this.bands.map(b => stationRow({
        title: tr(b.name), info: b.presets.slice(0, 4).map(p => tr(p.name)).join(" · "), onPlay: () => this.open(b),
      })),
    );
  },
  drawPad() {
    const key = (label, action) => h("button", { textContent: label, onclick: () => { action(); this.draw(); } });
    const digit = d => key(d, () => { if (this.entry.length < 9) this.entry += d; });
    const value = parseFloat(this.entry);
    view.replaceChildren(
      h("div", { className: "dial", textContent: this.entry || "–" }),
      h("p", { className: "label", textContent: t.enterFrequency }),
      h("div", { className: "pad" },
        ..."123456789".split("").map(digit),
        key(".", () => { if (!this.entry.includes(".")) this.entry += "."; }),
        digit("0"),
        key("⌫", () => { this.entry = this.entry.slice(0, -1); }),
        key(t.cancel, () => { this.entry = null; }),
        h("button", {
          className: "primary wide", textContent: "OK", disabled: !(value > 0),
          onclick: () => { this.entry = null; this.tune((value >= 2000 ? 1e3 : 1e6) * value); },
        }),
      ),
    );
  },
};

/* ---------- aircraft map ---------- */

function distanceKm([lat1, lon1], [lat2, lon2]) {
  const rad = Math.PI / 180;
  const a = Math.sin((lat2 - lat1) * rad / 2) ** 2
    + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin((lon2 - lon1) * rad / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
}

let leaflet = null;
function loadLeaflet() {
  leaflet = leaflet || new Promise((resolve, reject) => {
    document.head.append(h("link", { rel: "stylesheet", href: "vendor/leaflet/leaflet.css" }));
    document.head.append(h("script", { src: "vendor/leaflet/leaflet.js", onload: resolve, onerror: reject }));
  });
  return leaflet;
}

const adsb = {
  title: t.adsb,
  map: null,
  markers: new Map(),
  centred: false,
  box: h("div", { className: "map" }),
  info: h("div", { className: "map-info" }),
  list: h("div", { className: "map-list", hidden: true }),
  async render() {
    const toggle = h("button", { className: "map-action", textContent: t.list, onclick: () => {
      this.list.hidden = !this.list.hidden;
      toggle.classList.toggle("on", !this.list.hidden);
    } });
    view.classList.add("flush");
    view.replaceChildren(this.box, this.info, this.list, toggle);
    await loadLeaflet();
    if (!this.map) {
      this.map = L.map(this.box).setView([51, 10], 6);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 14, attribution: "© OpenStreetMap",
      }).addTo(this.map);
    }
    this.map.invalidateSize();
    if (state.source !== "adsb") await api("/api/adsb/start", {});
    this.poll();
  },
  leave() {
    view.classList.remove("flush");
    clearTimeout(this.timer);
  },
  async poll() {
    if (current !== this) return;
    try {
      this.update(await api("/api/adsb/aircraft"));
    } catch (e) { /* the next poll tries again */ }
    this.timer = setTimeout(() => this.poll(), 2000);
  },
  update({ aircraft, location }) {
    const located = aircraft.filter(a => a.lat !== undefined && a.lon !== undefined);
    this.info.textContent = `${aircraft.length} ${t.aircraftSeen} · ${located.length} ${t.withPosition}`;
    if (!this.centred && (location || located.length)) {
      if (location) this.map.setView(location, 8);
      else this.map.fitBounds(located.map(a => [a.lat, a.lon]), { maxZoom: 9, padding: [40, 40] });
      this.centred = true;
    }
    const seen = new Set();
    for (const a of located) {
      seen.add(a.hex);
      const label = [a.flight || a.hex, a.altitude !== undefined ? `${Math.round(a.altitude / 100) * 100} ft` : null]
        .filter(Boolean).join(" · ");
      const icon = L.divIcon({
        className: "plane", iconSize: [28, 28],
        html: `<svg viewBox="0 0 24 24" style="transform: rotate(${a.track || 0}deg)">${ICONS.adsb}</svg><span></span>`,
      });
      let marker = this.markers.get(a.hex);
      if (!marker) this.markers.set(a.hex, marker = L.marker([a.lat, a.lon], { icon }).addTo(this.map));
      marker.setLatLng([a.lat, a.lon]).setIcon(icon);
      marker.getElement().querySelector("span").textContent = label;
    }
    for (const [hex, marker] of this.markers) {
      if (!seen.has(hex)) { marker.remove(); this.markers.delete(hex); }
    }
    // nearest first when the own position is known, otherwise the most recently heard
    const km = a => location && a.lat !== undefined ? distanceKm(location, [a.lat, a.lon]) : Infinity;
    const sorted = [...aircraft].sort((a, b) => km(a) - km(b) || a.seen - b.seen);
    this.list.replaceChildren(...sorted.map(a => stationRow({
      title: a.flight || a.hex,
      info: [
        a.altitude !== undefined ? `${Math.round(a.altitude / 100) * 100} ft` : null,
        a.speed !== undefined ? `${Math.round(a.speed)} kt` : null,
        km(a) < Infinity ? `${Math.round(km(a))} km` : null,
      ].filter(Boolean).join(" · "),
      onPlay: () => { if (a.lat !== undefined) this.map.panTo([a.lat, a.lon]); },
    })));
  },
};

/* ---------- weather ---------- */

// Open-Meteo reports WMO weather codes; neighbouring codes share a description
const describe = code => t.wmo[[95, 85, 80, 71, 66, 61, 51, 45, 3, 2, 1, 0].find(c => code >= c)] || "";

const weather = {
  title: t.weather,
  async render() {
    view.replaceChildren(hint(t.loading));
    let data;
    try {
      data = await api("/api/weather");
    } catch (e) {
      view.replaceChildren(hint(e.message === "no location set" ? t.needLocation : say(e.message)));
      return;
    }
    const day = (d, i) => h("div", { className: "day" },
      h("b", { textContent: i ? new Date(d.date).toLocaleDateString(lang, { weekday: "long" }) : t.today }),
      h("span", { textContent: describe(d.code) }),
      h("span", { textContent: `${Math.round(d.min)}° / ${Math.round(d.max)}°` }),
      h("small", { textContent: d.rain === null ? "" : `${t.rain} ${d.rain} %` }));
    $("heading").textContent = data.place ? `${t.weather} · ${data.place}` : t.weather;
    const m = moon(), space = showSpace() ? await loadSpaceWeather() : null;
    const where = showSun() ? (await api("/api/location").catch(() => ({}))).location : null, sun = where ? sunTimes(where) : null;
    const daylight = sun && sun.rise ? Math.round((sun.set - sun.rise) / 60e3) : null;
    if (current !== this) return;
    view.replaceChildren(
      h("div", { className: "dial", innerHTML: `${Math.round(data.now.temperature)}° <small>${describe(data.now.code)}</small>` }),
      h("p", { className: "label meter", textContent: `${t.wind} ${Math.round(data.now.wind)} km/h` }),
      ...(state.alerts || []).filter(a => !a.until || a.until * 1000 > Date.now()).map(a => h("div", { className: `alert-box ${a.severity}` },
        h("b", { textContent: a[`headline_${lang}`] || a.headline_de }),
        h("p", { textContent: a[`description_${lang}`] || a.description_de }),
        h("small", { textContent: [a.until ? `${t.until} ${timeOf(a.until)}` : null, a[`instruction_${lang}`] || a.instruction_de].filter(Boolean).join(" · ") }))),
      ...data.days.map(day),
      ...(sun ? [h("div", { className: "day extra" }, h("b", { innerHTML: `${sunIcon(true, 28)} ${t.sun}` }),
        h("span", { textContent: sun.rise ? `${t.sunrise} ${clockOf(sun.rise)}` : sun.up ? t.sunUp : t.sunDown }),
        h("span", { textContent: sun.set ? `${t.sunset} ${clockOf(sun.set)}` : "" }),
        h("small", { textContent: daylight === null ? "" : `${t.daylight} ${Math.floor(daylight / 60)} h ${daylight % 60} min` }))] : []),
      ...(showMoon() ? [h("div", { className: "day extra" }, h("b", { innerHTML: `${moonIcon(m.phase)} ${t.moon}` }),
        h("span", { textContent: `${m.name}, ${m.lit} % ${t.moonLit}` }),
        h("span", { textContent: `${t.nextFull} ${shortDay(m.full)}` }), h("small", { textContent: `${t.nextNew} ${shortDay(m.newMoon)}` }))] : []),
      ...(space ? [h("button", { className: "day extra", onclick: () => show(propagationView) }, h("b", { textContent: t.propagation }),
        h("span", { textContent: spaceLine(space) }),
        h("span", { textContent: space.field || "" }), h("small", { textContent: space.xray ? `${t.xray} ${space.xray}` : "" }))] : []));
  },
};

/* ---------- location picker ---------- */

const locationPicker = {
  title: t.location,
  map: null,
  box: h("div", { className: "map crosshair" }),
  async render() {
    const save = h("button", { className: "primary map-action", textContent: t.locationSave, onclick: async () => {
      const centre = this.map.getCenter();
      await api("/api/location", { lat: centre.lat, lon: centre.lng });
      sunPlace = [centre.lat, centre.lng];
      idleWeatherAt = 0;
      show(settings);
    } });
    view.classList.add("flush");
    view.replaceChildren(this.box, h("div", { className: "map-info", textContent: t.locationHint }), save);
    await loadLeaflet();
    const { location } = await api("/api/location");
    if (!this.map) {
      this.map = L.map(this.box);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 14, attribution: "© OpenStreetMap" }).addTo(this.map);
    }
    this.map.setView(location || [51, 10], location ? 11 : 6);
    this.map.invalidateSize();
  },
  back() { show(settings); return true; },
  leave() { view.classList.remove("flush"); },
};

/* ---------- alarm clock ---------- */

// One sound for alarm, timer and reminders. A tap moves on to the next and plays it for a moment.
let toneNow = "", toneAll = [];
const toneButton = redraw => h("button", {
  textContent: `${t.toneLabel}: ${t.toneNames[toneNow] || toneNow}`,
  onclick: async () => {
    toneNow = toneAll[(toneAll.indexOf(toneNow) + 1) % toneAll.length];
    redraw();
    await api("/api/settings", { key: "tone", value: toneNow });
  },
});

const alarm = {
  title: t.alarm,
  data: { enabled: false, time: "07:00" },
  async render() {
    this.data = await api("/api/alarm");
    this.draw();
  },
  async change(minutes, enabled = this.data.enabled, station) {
    const [hh, mm] = this.data.time.split(":").map(Number);
    const total = (hh * 60 + mm + minutes + 1440) % 1440;
    const time = `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
    Object.assign(this.data, { time, enabled });
    this.draw();
    await api("/api/alarm", { enabled, time, station });
    if (station) this.render();
  },
  draw() {
    const step = (label, minutes) => h("button", { textContent: label, onclick: () => this.change(minutes) });
    view.replaceChildren(
      h("div", { className: "dial", textContent: this.data.time }),
      h("div", { className: "steps" }, step("− 1 h", -60), step("− 5 min", -5), step("+ 5 min", 5), step("+ 1 h", 60)),
      h("div", { className: "toolbar" }, h("button", {
        className: this.data.enabled ? "primary" : "", textContent: this.data.enabled ? t.alarmOn : t.alarmOff,
        onclick: () => this.change(0, !this.data.enabled),
      }), toneButton(() => this.draw())),
      h("p", { className: "label", textContent: t.wakesWith }),
      stationRow({ title: t.wakeTone, info: `${t.toneLabel}: ${t.toneNames[toneNow] || toneNow}`, active: this.data.tone,
        onPlay: () => this.change(0, this.data.enabled, "tone") }),
      ...(this.data.last || this.data.fixed ? [
        stationRow({
          title: t.wakeLast, info: this.data.last || "", active: !this.data.fixed && !this.data.tone,
          onPlay: () => this.change(0, this.data.enabled, "last"),
        }),
        // pins whatever was heard last; to pick another station, play it first
        stationRow({
          title: this.data.fixed ? `${t.wakeFixed}: ${this.data.fixed}` : `${t.wakeFix}: ${this.data.last}`,
          info: this.data.fixed && this.data.last && this.data.last !== this.data.fixed ? `→ ${t.wakeFix}: ${this.data.last}` : "",
          active: !!this.data.fixed, onPlay: () => this.change(0, this.data.enabled, "fix"),
        }),
      ] : [hint(t.wakesWithNothing)]),
      h("p", { className: "explain", textContent: t.wakeToneHint }));
  },
};

/* ---------- Bluetooth ---------- */

const bluetooth = {
  title: t.bluetooth,
  status: { devices: [], visible: 0, scanning: false },
  busy: null,
  async render() {
    this.draw();
    this.refresh();
  },
  async refresh() {
    clearTimeout(this.timer);
    if (current !== this) return;
    try { this.status = await api("/api/bluetooth"); } catch (e) { /* try again below */ }
    this.draw();
    this.timer = setTimeout(() => this.refresh(), 3000);
  },
  async act(action, body, busy) {
    this.busy = busy;
    this.error = null;
    this.draw();
    try { this.status = await api(`/api/bluetooth/${action}`, body); } catch (e) { this.error = e.message; }
    this.busy = null;
    this.draw();
  },
  draw() {
    if (current !== this) return;
    const s = this.status;
    const top = view.scrollTop;
    view.replaceChildren(
      h("div", { className: "toolbar wrap" },
        h("button", {
          className: s.visible ? "primary" : "",
          textContent: s.visible ? `${t.btVisibleFor} ${s.visible} ${t.seconds}` : t.btVisible,
          onclick: () => this.act("visible", { on: !s.visible }),
        }),
        h("button", {
          textContent: this.busy === "scan" ? t.btScanning : t.btScan, disabled: this.busy === "scan",
          onclick: () => this.act("scan", {}, "scan"),
        })),
      ...(s.visible ? [hint(t.btPhoneHint)] : []),
      ...(this.error ? [hint(say(this.error))] : []),
      ...s.devices.map(d => stationRow({
        title: d.name, active: d.connected,
        info: this.busy === d.mac ? t.loading : d.connected ? t.btConnected : d.paired ? t.btPaired : t.btNew,
        onPlay: () => this.act(d.connected ? "disconnect" : "connect", { mac: d.mac }, d.mac),
      })));
    view.scrollTop = top;
  },
  leave() { clearTimeout(this.timer); },
};

/* ---------- device ---------- */

const deviceView = {
  title: t.device,
  info: null,
  note: "",
  confirm: null,
  async render() {
    this.info = await api("/api/device");
    this.draw();
  },
  draw() {
    const d = this.info, r = d.release;
    const work = async (label, job) => {   // a note while something slow runs, then its outcome or its error
      this.note = label;
      this.draw();
      try { await job(); } catch (error) { this.note = say(error.message); }
      this.draw();
      // the outcome stands below the buttons, out of sight on a small display: bring it into view
      const outcome = this.note ? [...view.querySelectorAll(".hint")].pop() : view.querySelector(".found");
      if (outcome) outcome.scrollIntoView({ block: this.note ? "nearest" : "start" });
    };
    // switching the computer off takes two taps
    const twice = (id, label, action) => h("button", {
      className: this.confirm === id ? "primary" : "", textContent: this.confirm === id ? t.sure : label,
      onclick: () => {
        if (this.confirm === id) action();
        this.confirm = this.confirm === id ? null : id;
        this.draw();
      },
    });
    const bright = delta => h("button", { textContent: delta > 0 ? "+" : "−", onclick: async () => {
      d.brightness = (await api("/api/device/brightness", { percent: d.brightness + delta })).brightness;
      this.draw();
    } });
    view.replaceChildren(
      ...(d.brightness === null ? [] : [
        h("p", { className: "label", textContent: `${t.brightness}: ${d.brightness} %` }),
        h("div", { className: "steps" }, bright(-25), bright(-5), bright(5), bright(25))]),
      h("div", { className: "toolbar wrap" },
        d.wifi ? h("button", { textContent: t.wifi, onclick: () => show(wifiView) }) : null,
        d.clock ? h("button", { textContent: t.clockTitle, onclick: () => show(clockView) }) : null,
        // off keeps streams and the remote control from stalling on adapters that sleep too deeply
        d.wifi_powersave == null ? null : h("button", {
          className: d.wifi_powersave ? "on" : "", textContent: `${t.wifiSaving}: ${d.wifi_powersave ? t.on : t.off}`,
          onclick: async e => {
            e.target.disabled = true;
            try { await api("/api/device/wifi_powersave", { on: !d.wifi_powersave }); this.note = ""; }
            catch (error) { this.note = say(error.message); }
            this.render();
          },
        }),
        ...d.receivers.map(r => h("button", {
          className: r.on ? "on" : "", textContent: `${r.name}: ${r.on ? t.on : t.off}`,
          onclick: async () => { await api("/api/device/receiver", { id: r.id, on: !r.on }); this.render(); },
        }))),
      ...(d.power ? [h("div", { className: "toolbar wrap" },
        twice("reboot", t.restart, () => api("/api/device/power", { action: "reboot" })),
        twice("poweroff", t.shutDown, () => api("/api/device/power", { action: "poweroff" })))] : []),
      h("p", { className: "label", textContent: `${t.software}: RadioKiosk ${d.version}` }),
      ...(r.failed ? [hint(t.updateFailed(r.failed))] : []),
      ...(r.available ? [h("p", { className: "label found", textContent: `${t.version} ${r.available.version} ${t.available}` })] : []),
      h("div", { className: "toolbar wrap" },
        r.available && r.can ? h("button", {
          className: "primary", textContent: `${t.updateTo} ${r.available.version}`, onclick: () => work(t.updating, async () => {
            this.note = (await api("/api/device/update", {})).changed ? t.updated : t.upToDate;
          }),
        }) : null,
        h("button", { textContent: t.checkUpdates, onclick: () => work(t.checking, async () => {
          d.release = await api("/api/device/check", {});
          this.note = d.release.available ? "" : t.upToDate;
        }) }),
        r.can ? h("button", {
          className: r.auto ? "on" : "", textContent: `${t.autoUpdate}: ${r.auto ? t.on : t.off}`,
          onclick: async () => { await api("/api/settings", { key: "auto_update", value: !r.auto }); this.render(); },
        }) : null),
      ...(this.note ? [hint(this.note)] : r.can ? [] : [hint(t.noSelfUpdate)]),
      // release notes are written in Markdown; shown as plain text they read well enough without its marks
      ...(r.available ? [h("p", { className: "notes", textContent: r.available.notes.replace(/^#+ */gm, "").replace(/\*\*/g, "") })] : []));
  },
  back() { show(settings); return true; },
};

const wifiView = {
  title: t.wifi,
  networks: null,
  chosen: null,      // the network a password is being typed for
  password: "",
  note: "",
  async render() {
    this.chosen = null;
    this.draw();
    this.networks = await api("/api/wifi").catch(() => []);
    if (current === this) this.draw();
  },
  async connect(name, password) {
    this.note = t.connecting;
    this.chosen = null;
    this.draw();
    try {
      await api("/api/wifi", { name, password });
      this.note = "";
    } catch (e) { this.note = say(e.message); }
    this.render();
  },
  draw() {
    if (this.chosen) {
      const input = h("input", { type: "text", value: this.password, autocapitalize: "off", autocomplete: "off" });
      const go = () => this.connect(this.chosen, input.value);
      input.oninput = () => { this.password = input.value; };
      input.onkeydown = e => { if (e.key === "Enter") go(); };
      if (keyboardWanted()) input.inputMode = "none";
      view.replaceChildren(
        h("p", { className: "label", textContent: `${t.wifiPassword} ${this.chosen}` }),
        h("div", { className: "toolbar" }, input, h("button", { className: "primary", textContent: t.connect, onclick: go })),
        ...(keyboardWanted() ? [keyboard(input, go)] : []));
      return;
    }
    view.replaceChildren(
      ...(this.note ? [hint(this.note)] : []),
      ...(this.networks === null ? [hint(t.loading)] : this.networks.map(n => stationRow({
        title: n.name, info: `${n.signal} %${n.connected ? " · " + t.connected : ""}`, active: n.connected,
        onPlay: () => {
          if (n.connected) return;
          if (!n.secured) return this.connect(n.name, "");
          Object.assign(this, { chosen: n.name, password: "" });
          this.draw();
        },
      }))));
  },
  back() {
    if (this.chosen) { this.chosen = null; this.draw(); } else show(deviceView);
    return true;
  },
};

/* ---------- settings ---------- */

/* ---------- typing a text ---------- */

// One view for every text that has to be typed: a feed's address, a key. It brings the on-screen keyboard.
const textPrompt = {
  title: "",
  label: "", value: "", done: null, origin: null, numbers: false,
  ask(options) { Object.assign(this, { value: "", numbers: false }, options); show(this); },
  render() {
    const input = h("input", { type: "text", value: this.value, placeholder: this.label, autocapitalize: "off", spellcheck: false });
    const note = h("p", { className: "label" });
    const finish = async () => {
      try { await this.done(input.value.trim()); } catch (e) { note.textContent = say(e.message); return; }
      show(this.origin);
    };
    input.onkeydown = e => { if (e.key === "Enter") finish(); };
    const own = keyboardWanted();
    if (own) input.inputMode = "none";
    view.replaceChildren(h("p", { className: "label", textContent: this.label }), note,
      h("div", { className: "toolbar" }, input, h("button", { className: "primary", textContent: "OK", onclick: finish })),
      ...(own ? [keyboard(input, finish, this.numbers)] : []));
    if (!own) input.focus();
  },
  back() { show(this.origin); return true; },
};

const clockTime = seconds => {
  const s = Math.max(0, Math.round(seconds)), hours = Math.floor(s / 3600);
  const rest = `${String(Math.floor(s % 3600 / 60)).padStart(hours ? 2 : 1, "0")}:${String(s % 60).padStart(2, "0")}`;
  return hours ? `${hours}:${rest}` : rest;
};
const dayOf = unix => unix ? new Date(unix * 1000).toLocaleDateString(lang, { day: "numeric", month: "short", year: "numeric" }) : "";
const timeOf = unix => unix ? new Date(unix * 1000).toLocaleString(lang, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "";

/* ---------- podcasts ---------- */

const podcasts = {
  title: t.podcasts,
  tab: "subscriptions",
  typing: false,
  subscribed: [],
  suggested: [],
  results: [],
  query: "",
  error: null,
  async render() {
    ({ subscribed: this.subscribed, suggested: this.suggested } = await api("/api/podcasts"));
    this.draw();
  },
  async load(query) {
    this.results = null;
    this.error = null;
    this.draw();
    try { this.results = await api("/api/podcasts/search?q=" + encodeURIComponent(query)); }
    catch (e) { this.results = []; this.error = e.message; }
    if (current === this) this.draw();
  },
  draw() {
    const tabButton = id => h("button", {
      className: this.tab === id ? "on" : "", textContent: t[id],
      onclick: () => { Object.assign(this, { tab: id, typing: id === "search" && !this.results.length }); this.draw(); },
    });
    const parts = [h("div", { className: "tabs" }, tabButton("subscriptions"), tabButton("search"))];
    if (this.tab === "search") {
      const input = h("input", { type: "search", value: this.query, placeholder: t.search, enterKeyHint: "search" });
      const run = () => { this.query = input.value.trim(); this.typing = false; if (this.query) this.load(this.query); else this.draw(); };
      input.oninput = () => { this.query = input.value; };
      input.onkeydown = e => { if (e.key === "Enter") run(); };
      parts.push(h("div", { className: "toolbar" }, input, h("button", { className: "primary", textContent: t.go, onclick: run })));
      if (keyboardWanted()) {
        if (this.typing) {
          input.inputMode = "none";
          view.replaceChildren(...parts, keyboard(input, run));
          return;
        }
        input.onfocus = () => { this.typing = true; this.draw(); };
      }
    }
    const list = this.tab === "subscriptions" ? this.subscribed : this.results;
    if (list === null) parts.push(hint(t.loading));
    else if (this.error) parts.push(hint(say(this.error)));
    else if (!list.length) parts.push(hint(this.tab === "subscriptions" ? t.noSubscriptions : this.query ? t.noResults : ""));
    else for (const p of list) {
      parts.push(stationRow({ title: p.title, info: p.author, logo: p.image, onPlay: () => episodes.open(p) }));
    }
    if (this.tab === "subscriptions" && this.suggested.length) {
      parts.push(h("p", { className: "label", textContent: t.suggestions }),
        ...this.suggested.map(p => stationRow({ title: p.title, info: p.author, onPlay: () => episodes.open(p) })));
    }
    const top = view.scrollTop;
    view.replaceChildren(...parts);
    view.scrollTop = top;
  },
};

// Titles found and opened by yt-dlp, played as sound. A row plays; the star keeps a title for later.
const mediaView = {
  title: t.media,
  tab: "kept",
  typing: false,
  kept: [],
  searches: [],
  loaded: false,   // until the service has answered, "nothing kept" would be a guess
  version: undefined,
  results: [],
  query: "",
  error: null,
  note: "",
  async render() {
    this.draw();
    ({ kept: this.kept, searches: this.searches, version: this.version } = await api("/api/media"));
    this.loaded = true;
    if (!this.kept.length && !this.searches.length && this.tab === "kept") Object.assign(this, { tab: "search", typing: true });
    if (current === this) this.draw();
  },
  async load(query) {
    this.results = null;
    this.error = null;
    this.draw();
    let found = [];
    try { found = this.results = await api(`/api/media/search?lang=${lang}&q=` + encodeURIComponent(query)); }
    catch (e) { this.results = []; this.error = e.message; }
    if (current === this) this.draw();
    // The list gave no day for some titles: those are opened one by one, which takes a few seconds each.
    const undated = found.filter(item => !item.date && !item.live).slice(0, 6);
    for (const item of undated) item.dating = true;   // shown as "loading" where the day will stand
    if (undated.length && current === this) this.draw();
    for (const item of undated) {
      try { item.date = (await api("/api/media/date?url=" + encodeURIComponent(item.url))).date; } catch (e) {}
      item.dating = false;
      if (this.results !== found) return;   // another search since
      if (current === this && !this.typing) this.draw();
    }
  },
  // The star changes at once and takes no second tap until the service has answered: on a small
  // computer that can take a moment, and tapping again would undo it.
  saving: false,
  async keepSearch(query, on) {
    if (this.saving) return;
    this.saving = true;
    const before = this.searches;
    this.searches = on ? [query, ...before] : before.filter(s => s.toLowerCase() !== query.toLowerCase());
    this.draw();
    try { ({ searches: this.searches } = await api("/api/media/search", { query, on })); } catch (e) { this.searches = before; }
    this.saving = false;
    if (current === this && !this.typing) this.draw();
  },
  async keep(item, on) {
    if (this.saving) return;
    this.saving = true;
    const before = this.kept;
    this.kept = on ? [item, ...before] : before.filter(k => k.id !== item.id);
    this.draw();
    try { ({ kept: this.kept } = await api("/api/media/keep", { item, on })); } catch (e) { this.kept = before; }
    this.saving = false;
    if (current === this && !this.typing) this.draw();
  },
  async fetch() {
    this.note = t.loading;
    this.draw();
    try { this.version = (await api("/api/media/fetch", {})).version; this.note = ""; }
    catch (e) { this.note = say(e.message); }
    if (current === this) this.draw();
  },
  draw() {
    const tabButton = id => h("button", {
      className: this.tab === id ? "on" : "", textContent: id === "kept" ? t.mediaKept : t.search,
      onclick: () => { Object.assign(this, { tab: id, typing: id === "search" && !(this.results || []).length }); this.draw(); },
    });
    const parts = [h("div", { className: "tabs" }, tabButton("kept"), tabButton("search"))];
    if (this.version === null) {
      view.replaceChildren(...parts, hint(t.mediaMissing),
        h("div", { className: "toolbar center" }, h("button", { className: "primary", textContent: t.mediaFetch, onclick: () => this.fetch() })),
        ...(this.note ? [hint(this.note)] : []));
      return;
    }
    if (this.tab === "search") {
      const input = h("input", { type: "search", value: this.query, placeholder: t.mediaSearch, enterKeyHint: "search" });
      const run = () => { this.query = input.value.trim(); this.typing = false; if (this.query) this.load(this.query); else this.draw(); };
      input.oninput = () => { this.query = input.value; };
      input.onkeydown = e => { if (e.key === "Enter") run(); };
      const saved = this.searches.some(s => s.toLowerCase() === this.query.toLowerCase());
      parts.push(h("div", { className: "toolbar" }, input, h("button", { className: "primary", textContent: t.go, onclick: run }),
        ...(this.query && !this.typing ? [h("button", { className: "icon star" + (saved ? " on" : ""), innerHTML: icon("star"),
          ariaLabel: t.mediaKeepSearch, onclick: () => this.keepSearch(this.query, !saved) })] : [])));
      if (keyboardWanted()) {
        if (this.typing) {
          input.inputMode = "none";
          view.replaceChildren(...parts, keyboard(input, run));
          return;
        }
        input.onfocus = () => { this.typing = true; this.draw(); };
      }
    }
    if (state.source === "media") {
      const seek = seconds => h("button", { textContent: `${seconds > 0 ? "+" : "−"}${Math.abs(seconds)} s`,
        onclick: () => api("/api/media/seek", { seconds }) });
      parts.push(h("div", { className: "toolbar wrap" }, seek(-30), seek(30), h("span", { className: "label", textContent:
        state.status === "loading" ? t.mediaOpening : state.detail.position === undefined ? ""
          : `${clockTime(state.detail.position)}${state.detail.length ? " / " + clockTime(state.detail.length) : ""}` })));
    }
    if (this.tab === "kept" && this.searches.length) {
      parts.push(h("p", { className: "label", textContent: t.mediaSearches }), ...this.searches.map(query => stationRow({
        title: query, info: t.search,
        onPlay: () => { Object.assign(this, { tab: "search", query, typing: false }); this.load(query); },
        starred: true, onStar: () => this.keepSearch(query, false),
      })));
      if (this.kept.length) parts.push(h("p", { className: "label", textContent: t.mediaTitles }));
    }
    const list = this.tab === "kept" ? (this.loaded ? this.kept : null) : this.results;
    if (list === null) parts.push(hint(t.loading));
    else if (this.error) parts.push(hint(say(this.error)));
    else if (!list.length) parts.push(hint(this.tab === "kept" ? (this.searches.length ? "" : t.mediaNoneKept) : this.query ? t.noResults : ""));
    else for (const item of list) {
      const kept = this.kept.some(k => k.id === item.id);
      parts.push(stationRow({
        title: item.title,
        info: [item.author, item.live ? t.mediaLive : item.seconds ? clockTime(item.seconds) : null, item.dating ? t.mediaDating : roughDay(item.date)].filter(Boolean).join(" · "),
        active: state.source === "media" && state.detail.id === item.id,
        onPlay: () => api("/api/media/play", item).catch(() => {}),
        starred: kept,
        onStar: () => this.keep(item, !kept),
      }));
    }
    const top = view.scrollTop;
    view.replaceChildren(...parts);
    view.scrollTop = top;
  },
  onState() { if (!this.typing) this.draw(); },
};

// When a title appeared, as far as a list tells: today and the two days before by name, with the
// hour where it is known; then the day; and for what is older than a month only month and year,
// because the list then says no more than "3 months ago".
function roughDay(unix) {
  if (!unix) return "";
  const then = new Date(unix * 1000), midnight = new Date().setHours(0, 0, 0, 0);
  const days = Math.round((midnight - new Date(then).setHours(0, 0, 0, 0)) / 86400000);
  if (days > 31) return then.toLocaleDateString(lang, { month: "short", year: "numeric" });
  if (days < 0) return dayOf(unix);
  if (days > 6) return `${t.about} ${dayOf(unix)}`;   // "2 weeks ago" is a day only roughly
  if (days > 2) return dayOf(unix);
  const hour = unix % 86400 ? `, ${t.about} ${t.oclock(then.getHours())}` : "";   // a whole day in UTC means only the day is known
  return [t.today, t.yesterday, t.dayBefore][days] + hour;
}

const mediaSettings = {
  title: t.media,
  note: "",
  async render() {
    const { version } = await api("/api/media");
    if (current !== this) return;
    view.replaceChildren(
      h("p", { className: "explain", textContent: t.mediaHint }),
      h("p", { className: "label", textContent: version ? `yt-dlp ${version}` : t.mediaMissing }),
      h("div", { className: "toolbar" }, h("button", { textContent: version ? t.mediaRenew : t.mediaFetch, onclick: async () => {
        this.note = t.loading;
        this.render();
        try { await api("/api/media/fetch", {}); this.note = ""; } catch (e) { this.note = say(e.message); }
        this.render();
      } })),
      ...(this.note ? [hint(this.note)] : []));
  },
  leave() { this.note = ""; },
  back() { show(settings); return true; },
};

// The episodes of one podcast, with the controls of the one that is playing.
const episodes = {
  title: t.podcasts,
  podcast: null,
  list: null,
  error: null,
  book: false,   // an audiobook: its chapters come from the library, and it is kept on the shelf
  open(podcast, book = false) { Object.assign(this, { podcast, book, list: null, error: null, title: podcast.title }); show(this); },
  async render() {
    this.draw();
    try {
      this.list = (await api(this.book ? "/api/audiobooks/chapters?id=" + encodeURIComponent(this.podcast.id)
        : "/api/podcasts/episodes?feed=" + encodeURIComponent(this.podcast.feed))).episodes;
    }
    catch (e) { this.list = []; this.error = e.message; }
    if (current === this) this.draw();
  },
  draw() {
    const subscribed = this.book ? audiobooksView.shelf.some(b => b.id === this.podcast.id)
      : podcasts.subscribed.some(p => p.feed === this.podcast.feed);
    const mine = state.source === "podcast" && this.list && this.list.some(e => e.id === state.detail.id);
    const seek = seconds => h("button", { textContent: `${seconds > 0 ? "+" : "−"}${Math.abs(seconds)} s`,
      onclick: () => api("/api/podcasts/seek", { seconds }) });
    const parts = [h("div", { className: "toolbar wrap" },
      h("button", { className: subscribed ? "on" : "",
        textContent: this.book ? (subscribed ? t.keptBook : t.keepBook) : (subscribed ? t.subscribedOn : t.subscribe), onclick: async () => {
          if (this.book) {
            await api("/api/audiobooks/shelf", { book: this.podcast, on: !subscribed });
            ({ shelf: audiobooksView.shelf } = await api("/api/audiobooks"));
          } else {
            await api("/api/podcasts/subscribe", { podcast: this.podcast, on: !subscribed });
            ({ subscribed: podcasts.subscribed, suggested: podcasts.suggested } = await api("/api/podcasts"));
          }
          this.draw();
        } }),
      ...(mine ? [seek(-30), seek(30), h("span", { className: "label", textContent:
        state.detail.position === undefined ? "" : `${clockTime(state.detail.position)} / ${clockTime(state.detail.length)}` })] : []))];
    if (this.list === null) parts.push(hint(t.loading));
    else if (this.error) parts.push(hint(say(this.error)));
    else if (!this.list.length) parts.push(hint(this.book ? t.noChapters : t.noEpisodes));
    else for (const e of this.list) {
      parts.push(stationRow({
        title: e.title,
        info: [dayOf(e.date), e.seconds ? clockTime(e.seconds) : null, e.heard ? `${t.heardTo} ${clockTime(e.heard)}` : null]
          .filter(Boolean).join(" · "),
        active: state.source === "podcast" && state.detail.id === e.id,
        onPlay: () => api("/api/podcasts/play", { id: e.id, title: e.title, audio: e.audio, podcast: this.podcast.title }),
      }));
    }
    const top = view.scrollTop;
    view.replaceChildren(...parts);
    view.scrollTop = top;
  },
  onState() { this.draw(); },
  back() { show(this.book ? audiobooksView : podcasts); return true; },
};

const podcastSettings = {
  title: t.podcastDirectory,
  async render() {
    const s = await api("/api/settings");
    const set = async (key, value) => { await api("/api/settings", { key, value }); };
    const secretField = (key, label) => h("button", {
      textContent: `${label}: ${s[key] ? t.isSet : t.notSet}`,
      onclick: () => textPrompt.ask({ title: label, label, value: s[key], origin: this, done: value => set(key, value) }),
    });
    view.replaceChildren(
      h("p", { className: "explain", textContent: t.directoryHint }),
      h("div", { className: "toolbar wrap" }, ...Object.keys(t.directories).map(id => h("button", {
        className: s.podcast_provider === id ? "on" : "", textContent: t.directories[id],
        onclick: async () => { await set("podcast_provider", id); this.render(); },
      }))),
      ...(s.podcast_provider === "podcastindex" ? [h("div", { className: "toolbar wrap" },
        secretField("podcast_key", t.apiKey), secretField("podcast_secret", t.apiSecret))] : []));
  },
  back() { show(settings); return true; },
};

/* ---------- news reader ---------- */

// Refreshes itself while it is open; like the gallery it is there to be looked at, so no idle screen.
const news = {
  title: t.news,
  articles: null,
  feeds: [],
  timer: null,
  async render() {
    this.draw();
    await this.load();
  },
  async load() {
    clearTimeout(this.timer);
    try { ({ articles: this.articles, feeds: this.feeds, suggested: this.suggested } = await api("/api/feeds")); }
    catch (e) { this.articles = this.articles || []; }
    if (current !== this) return;
    this.draw();
    this.timer = setTimeout(() => this.load(), 60e3);
  },
  leave() { clearTimeout(this.timer); },
  draw() {
    const parts = [h("div", { className: "toolbar" },
      h("button", { textContent: t.manageFeeds, onclick: () => { feedList.origin = news; show(feedList); } }))];
    if (this.articles === null) parts.push(hint(t.loading));
    else if (!this.feeds.length) parts.push(hint(t.noFeeds));
    else if (!this.articles.length) parts.push(hint(t.noArticles));
    else for (const a of this.articles) {
      parts.push(stationRow({ title: a.title, info: [a.source, timeOf(a.date)].filter(Boolean).join(" · "),
        onPlay: () => article.open(a) }));
    }
    const top = view.scrollTop;
    view.replaceChildren(...parts);
    view.scrollTop = top;
  },
};

const article = {
  title: t.news,
  item: null,
  open(item) { this.item = item; show(this); },
  render() {
    const a = this.item;
    view.replaceChildren(h("div", { className: "article" },
      h("small", { textContent: [a.source, timeOf(a.date)].filter(Boolean).join(" · ") }),
      h("h2", { textContent: a.title }), h("p", { textContent: a.summary }), h("small", { textContent: a.link })));
  },
  back() { show(news); return true; },
};

const feedList = {
  title: t.manageFeeds,
  async render() {
    const { feeds, suggested } = await api("/api/feeds");
    const note = h("p", { className: "label" });
    view.replaceChildren(
      h("div", { className: "toolbar" }, h("button", { className: "primary", textContent: t.addFeed, onclick: () => textPrompt.ask({
        title: t.addFeed, label: t.feedAddress, value: "https://", origin: this,
        done: url => api("/api/feeds", { action: "add", url }),
      }) })),
      ...feeds.map(f => h("div", { className: "row" },
        h("button", {}, h("span", { className: "texts" }, h("b", { textContent: f.title }), h("small", { textContent: f.url }))),
        h("button", { className: "icon", textContent: "×", ariaLabel: t.remove,
          onclick: async () => { await api("/api/feeds", { action: "remove", url: f.url }); this.render(); } }))),
      ...(suggested.length ? [h("h2", { className: "section", textContent: t.suggestions }), note] : []),
      ...Object.keys(t.feedGroups).flatMap(group => {
        const offered = suggested.filter(f => f.group === group);
        return offered.length ? [h("p", { className: "label", textContent: t.feedGroups[group] }), ...offered.map(f => h("div", { className: "row" },
          h("button", {}, h("span", { className: "texts" }, h("b", { textContent: f.title }), h("small", { textContent: f.url }))),
          h("button", { className: "icon", textContent: "+", ariaLabel: t.addFeed, onclick: async e => {
            e.target.disabled = true;
            try { await api("/api/feeds", { action: "add", url: f.url }); this.render(); }
            catch (error) { note.textContent = say(error.message); e.target.disabled = false; }
          } })))] : [];
      }));
  },
  back() { show(this.origin || news); return true; },
};

/* ---------- wireless sensors ---------- */

const sensors = {
  title: t.sensors,
  timer: null,
  async render() {
    view.replaceChildren(hint(t.sensorsWaiting));
    if (state.source !== "sensors") await api("/api/sensors/start", {});
    this.poll();
  },
  leave() { clearTimeout(this.timer); },
  async poll() {
    if (current !== this) return;
    try { this.draw((await api("/api/sensors")).sensors); } catch (e) { /* the next poll tries again */ }
    this.timer = setTimeout(() => this.poll(), 2000);
  },
  draw(list) {
    const w = t.sensorWords;
    const top = view.scrollTop;
    view.replaceChildren(...(list.length ? list.map(s => stationRow({
      title: [s.temperature_C !== undefined ? `${s.temperature_C.toFixed(1)} °C` : null,
        s.humidity !== undefined ? `${Math.round(s.humidity)} % ${w.humidity}` : null,
        s.pressure_hPa !== undefined ? `${Math.round(s.pressure_hPa)} hPa` : null,
        s.wind_avg_km_h !== undefined ? `${w.wind} ${Math.round(s.wind_avg_km_h)} km/h` : null,
        s.rain_mm !== undefined ? `${w.rain} ${s.rain_mm} mm` : null].filter(Boolean).join(" · ") || s.model,
      info: [s.model, s.channel != null ? `${w.channel} ${s.channel}` : null, s.id != null ? `ID ${s.id}` : null,
        s.battery_ok === 0 ? w.battery : null,
        lang === "de" ? `${w.ago} ${clockTime(s.seen)}` : `${clockTime(s.seen)} ${w.ago}`].filter(Boolean).join(" · "),
      onPlay: () => {},
    })) : [hint(t.sensorsWaiting)]));
    view.scrollTop = top;
  },
};

/* ---------- ships ---------- */

const ships = {
  title: t.ais,
  map: null,
  markers: new Map(),
  centred: false,
  box: h("div", { className: "map" }),
  info: h("div", { className: "map-info" }),
  list: h("div", { className: "map-list", hidden: true }),
  async render() {
    const toggle = h("button", { className: "map-action", textContent: t.list, onclick: () => {
      this.list.hidden = !this.list.hidden;
      toggle.classList.toggle("on", !this.list.hidden);
    } });
    view.classList.add("flush");
    view.replaceChildren(this.box, this.info, this.list, toggle);
    await loadLeaflet();
    if (!this.map) {
      this.map = L.map(this.box).setView([51, 10], 6);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 16, attribution: "© OpenStreetMap" }).addTo(this.map);
    }
    this.map.invalidateSize();
    if (state.source !== "ais") await api("/api/ais/start", {});
    this.poll();
  },
  leave() {
    view.classList.remove("flush");
    clearTimeout(this.timer);
  },
  async poll() {
    if (current !== this) return;
    try { this.update(await api("/api/ais/ships")); } catch (e) { /* the next poll tries again */ }
    this.timer = setTimeout(() => this.poll(), 3000);
  },
  update({ ships: list, location }) {
    const located = list.filter(s => s.lat !== undefined);
    this.info.textContent = `${list.length} ${t.shipsSeen} · ${located.length} ${t.withPosition}`;
    if (!this.centred && (location || located.length)) {
      if (location) this.map.setView(location, 10);
      else this.map.fitBounds(located.map(s => [s.lat, s.lon]), { maxZoom: 12, padding: [40, 40] });
      this.centred = true;
    }
    const seen = new Set();
    for (const s of located) {
      seen.add(s.mmsi);
      const icon = L.divIcon({
        className: "plane", iconSize: [28, 28],
        html: `<svg viewBox="0 0 24 24" style="transform: rotate(${s.track || 0}deg)"><path d="M12 2l5 8v10H7V10z"/></svg><span></span>`,
      });
      let marker = this.markers.get(s.mmsi);
      if (!marker) this.markers.set(s.mmsi, marker = L.marker([s.lat, s.lon], { icon }).addTo(this.map));
      marker.setLatLng([s.lat, s.lon]).setIcon(icon);
      marker.getElement().querySelector("span").textContent = s.name || s.mmsi;
    }
    for (const [mmsi, marker] of this.markers) {
      if (!seen.has(mmsi)) { marker.remove(); this.markers.delete(mmsi); }
    }
    const km = s => location && s.lat !== undefined ? distanceKm(location, [s.lat, s.lon]) : Infinity;
    this.list.replaceChildren(...[...list].sort((a, b) => km(a) - km(b) || a.seen - b.seen).map(s => stationRow({
      title: s.name || String(s.mmsi),
      info: [s.speed !== undefined ? `${s.speed.toFixed(1)} kn` : null, s.destination ? `→ ${s.destination}` : null,
        km(s) < Infinity ? `${km(s).toFixed(1)} km` : null].filter(Boolean).join(" · "),
      onPlay: () => { if (s.lat !== undefined) this.map.panTo([s.lat, s.lon]); },
    })));
  },
};

/* ---------- timer and stopwatch ---------- */

// The countdown runs in the service and rings whatever the screen shows. The stopwatch
// only counts on this display; it keeps running while other views are open.
const timerView = {
  title: t.timer,
  tab: "timer",
  minutes: 5,
  ticker: null,
  render() {
    clearInterval(this.ticker);
    this.ticker = setInterval(() => this.draw(), 100);
    this.draw();
  },
  leave() { clearInterval(this.ticker); },
  draw() {
    const tabButton = (id, label) => h("button", { className: this.tab === id ? "on" : "", textContent: label,
      onclick: () => { this.tab = id; this.shown = null; this.draw(); } });
    const tabs = h("div", { className: "tabs" }, tabButton("timer", t.timer), tabButton("stopwatch", t.stopwatch));
    const timer = state.timer || {};
    let big, buttons, key;
    if (this.tab === "stopwatch") {
      const started = Number(pref("stopwatch_started", "0")), before = Number(pref("stopwatch_elapsed", "0"));
      const elapsed = before + (started ? Date.now() - started : 0);
      big = `${clockTime(Math.floor(elapsed / 1000))}.${Math.floor(elapsed % 1000 / 100)}`;
      key = `stopwatch ${!!started}`;
      buttons = () => [
        h("button", { className: "primary", textContent: started ? t.stopIt : t.start, onclick: () => {
          const since = Number(pref("stopwatch_started", "0"));   // read at the tap, not when the button was drawn
          if (since) setPref("stopwatch_elapsed", Number(pref("stopwatch_elapsed", "0")) + Date.now() - since);
          setPref("stopwatch_started", since ? 0 : Date.now());
        } }),
        h("button", { textContent: t.reset, onclick: () => { setPref("stopwatch_elapsed", 0); setPref("stopwatch_started", 0); } })];
    } else if (timer.ringing) {
      big = t.timeUp;
      key = "ringing";
      buttons = () => [h("button", { className: "primary", textContent: t.stopIt, onclick: () => api("/api/timer", { seconds: 0 }) })];
    } else if (timer.until) {
      big = clockTime(timer.until - Date.now() / 1000);
      key = "running";
      buttons = () => [h("button", { textContent: t.cancel, onclick: () => api("/api/timer", { seconds: 0 }) })];
    } else {
      big = clockTime(this.minutes * 60);
      key = "set";
      const step = by => h("button", { textContent: `${by > 0 ? "+" : "−"}${Math.abs(by)}`,
        onclick: () => { this.minutes = Math.max(1, Math.min(600, this.minutes + by)); } });
      buttons = () => [step(-5), step(-1), step(1), step(5),
        h("button", { className: "primary", textContent: t.start, onclick: () => api("/api/timer", { seconds: this.minutes * 60 }) })];
    }
    // only the digits change ten times a second; rebuilt buttons would swallow taps
    if (this.shown !== key || !view.querySelector(".big")) {
      this.shown = key;
      const presets = key === "set" ? [h("div", { className: "toolbar wrap center" }, ...[1, 3, 5, 10, 15, 20, 30, 45, 60].map(m =>
        h("button", { textContent: `${m} ${t.minutes}`, onclick: () => api("/api/timer", { seconds: m * 60 }) })),
        toneButton(() => { this.shown = null; this.draw(); }))] : [];
      view.replaceChildren(tabs, h("div", { className: "big" }), h("div", { className: "toolbar wrap center" }, ...buttons()), ...presets);
    }
    view.querySelector(".big").classList.toggle("words", key === "ringing");
    view.querySelector(".big").textContent = big;
  },
  onState() { this.draw(); },
};

/* ---------- moon ---------- */

// The phase follows from the length of the lunar month, counted from a known new moon.
// Good to a few hours, which is plenty for a calendar.
const LUNATION = 29.530588853, KNOWN_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);
function moon(date = new Date()) {
  const phase = ((((date - KNOWN_NEW_MOON) / 864e5) % LUNATION + LUNATION) % LUNATION) / LUNATION;
  const next = target => new Date(date.getTime() + ((target - phase + 1) % 1) * LUNATION * 864e5);
  return { phase, lit: Math.round((1 - Math.cos(2 * Math.PI * phase)) * 50), name: t.moonPhases[Math.round(phase * 8) % 8],
    full: next(0.5), newMoon: next(0) };
}
// The lit part: half the disc on the side of the sun, closed by the terminator, an ellipse that flattens towards the quarters.
function moonIcon(phase, size = 28) {
  const waxing = phase < 0.5, bulge = (10 * Math.abs(Math.cos(2 * Math.PI * phase))).toFixed(2);
  const gibbous = phase > 0.25 && phase < 0.75;
  return `<svg viewBox="0 0 24 24" style="width:${size}px;height:${size}px;stroke:none">`
    + `<circle cx="12" cy="12" r="10" fill="#3b4656"/>`
    + `<path fill="#f1e9c9" d="M12 2A10 10 0 0 ${waxing ? 1 : 0} 12 22A${bulge} 10 0 0 ${waxing === gibbous ? 1 : 0} 12 2z"/></svg>`;
}
const moonLine = () => { const m = moon(); return `${m.name} ${m.lit} %`; };
const shortDay = date => date.toLocaleDateString(lang, { weekday: "short", day: "numeric", month: "short" });
const showMoon = () => pref("show_moon", "off") === "on", showSpace = () => pref("show_space", "off") === "on";

/* ---------- sun ---------- */

// Sunrise and sunset of the day for a place, from the sunrise equation: the sun's path through the year,
// and the moment its upper edge crosses the horizon, light bent by the air included. Good to a minute or two.
// Where the sun stays below or above the horizon all day, rise and set are null and up says which.
function sunTimes([lat, lon], date = new Date()) {
  const rad = Math.PI / 180, noon = new Date(date);
  noon.setHours(12, 0, 0, 0);
  const day = Math.round(noon / 864e5 + 2440587.5 - 2451545);   // days since noon of 1 January 2000
  const mean = day - lon / 360;
  const anomaly = (357.5291 + 0.98560028 * mean) % 360;
  const centre = 1.9148 * Math.sin(anomaly * rad) + 0.02 * Math.sin(2 * anomaly * rad) + 0.0003 * Math.sin(3 * anomaly * rad);
  const longitude = (anomaly + centre + 180 + 102.9372) % 360;
  const transit = 2451545 + mean + 0.0053 * Math.sin(anomaly * rad) - 0.0069 * Math.sin(2 * longitude * rad);
  const declination = Math.asin(Math.sin(longitude * rad) * Math.sin(23.4397 * rad));
  const cosHour = (Math.sin(-0.833 * rad) - Math.sin(lat * rad) * Math.sin(declination)) / (Math.cos(lat * rad) * Math.cos(declination));
  if (Math.abs(cosHour) > 1) return { rise: null, set: null, up: cosHour < -1 };
  const hour = Math.acos(cosHour) / rad / 360, moment = julian => new Date((julian - 2440587.5) * 864e5);
  return { rise: moment(transit - hour), set: moment(transit + hour) };
}
// A sun on the horizon, with an arrow up for the morning or down for the evening.
function sunIcon(rising, size = 24) {
  return `<svg viewBox="0 0 24 24" style="width:${size}px;height:${size}px;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round">`
    + `<path d="M6 17a6 6 0 0 1 12 0" stroke="#f2b544"/><path d="M2 21h20" stroke="currentColor"/>`
    + `<path d="${rising ? "M12 2v6M9 5l3-3 3 3" : "M12 2v6M9 5l3 3 3-3"}" stroke="#f2b544"/></svg>`;
}
const showSun = () => pref("show_sun", "on") === "on";
const clockOf = date => date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
let sunPlace = null, sunPlaceAt = 0;   // the location, asked for again every quarter of an hour

/* ---------- propagation ---------- */

let spaceWeather = null, spaceWeatherAt = 0;
async function loadSpaceWeather() {
  if (Date.now() - spaceWeatherAt < 10 * 60e3 && spaceWeather) return spaceWeather;
  spaceWeatherAt = Date.now();
  try { spaceWeather = await api("/api/propagation"); } catch (e) { /* keep what was read last */ }
  return spaceWeather;
}
const spaceLine = s => [s.flux != null ? `SFI ${s.flux}` : null, s.k != null ? `K ${s.k}` : null,
  s.sonde ? `MUF ${s.sonde.muf} MHz` : null].filter(Boolean).join(" · ");

const propagationView = {
  title: t.propagation,
  timer: null,
  async render() {
    view.replaceChildren(hint(t.loading));
    spaceWeatherAt = 0;
    const s = await loadSpaceWeather();
    if (current !== this) return;
    if (!s) { view.replaceChildren(hint(say("propagation data unreachable"))); return; }
    const figure = (label, value) => value == null || value === "" ? null
      : h("div", {}, h("b", { textContent: value }), h("small", { textContent: label }));
    const ranges = [...new Set(s.bands.map(b => b.band))];
    const cell = (band, time) => {
      const state = (s.bands.find(b => b.band === band && b.time === time) || {}).state;
      return h("span", { className: `cond ${state || ""}`, textContent: t.conditions[state] || "–" });
    };
    const open = s.vhf.filter(p => !/closed/i.test(p.state));
    view.replaceChildren(
      h("div", { className: "figures" }, figure("SFI", s.flux), figure(t.sunspots, s.sunspots), figure("K", s.k), figure("A", s.a),
        figure(t.xray, s.xray), figure(`${t.solarWind} km/s`, s.wind != null ? Math.round(s.wind) : null), figure("Bz nT", s.bz)),
      h("p", { className: "explain", textContent: s.sonde
        ? `${t.mufHere} ${s.sonde.name}: ${s.sonde.muf} MHz` + (s.sonde.fof2 ? ` · foF2 ${s.sonde.fof2} MHz` : "")
          + ` (${s.sonde.km} ${t.sondeAway} ${s.sonde.age} ${t.minutesAgo})`
        : t.noSonde }),
      h("h2", { className: "section", textContent: t.bandConditions }),
      h("div", { className: "conds" }, h("span"), h("b", { textContent: t.day }), h("b", { textContent: t.night }),
        ...ranges.flatMap(band => [h("span", { textContent: band.replace("-", " – ") }), cell(band, "day"), cell(band, "night")])),
      ...(open.length ? [h("p", { className: "explain", textContent: open.map(p => `${p.name} (${p.where}): ${p.state}`).join(" · ") })] : []),
      h("p", { className: "label", textContent: [s.field ? `${t.geomagnetic}: ${s.field}` : null,
        s.noise ? `${t.noiseLevel}: ${s.noise}` : null, s.updated].filter(Boolean).join(" · ") }),
      h("p", { className: "label", textContent: t.propagationCredit }));
    clearTimeout(this.timer);
    this.timer = setTimeout(() => { if (current === this) this.render(); }, 10 * 60e3);
  },
  leave() { clearTimeout(this.timer); },
};

/* ---------- own music ---------- */

const musicView = {
  title: t.music,
  path: "",
  list: null,
  async render() {
    this.list = await api("/api/music?path=" + encodeURIComponent(this.path));
    if (current === this) this.draw();
  },
  draw() {
    const d = this.list, mine = state.source === "music";
    if (!d) { view.replaceChildren(hint(t.loading)); return; }
    const open = path => { this.path = path; view.scrollTop = 0; this.render(); };
    const play = (file, shuffle) => () => api("/api/music/play", { path: d.path, file, shuffle });
    const top = view.scrollTop;
    view.replaceChildren(
      h("div", { className: "toolbar wrap" },
        h("button", { className: "primary", textContent: t.playAll, disabled: !d.files.length, onclick: play(null, false) }),
        h("button", { textContent: t.shuffled, disabled: !d.files.length, onclick: play(null, true) }),
        ...(mine ? [h("button", { textContent: "◀◀", onclick: () => api("/api/music/skip", { step: -1 }) }),
          h("button", { textContent: "▶▶", onclick: () => api("/api/music/skip", { step: 1 }) })] : []),
        h("button", { textContent: t.musicFolder, onclick: async () => {
          await loadGallery();   // for the usual places a folder picker starts from
          folderPicker.open(d.root, { origin: this, pick: async path => { await api("/api/settings", { key: "music_folder", value: path }); this.path = ""; } });
        } })),
      h("p", { className: "label", textContent: d.path ? `${d.root}/${d.path}` : d.root }),
      ...(d.missing ? [hint(t.musicMissing)] : []),
      ...(d.parent !== null ? [stationRow({ title: "‥", onPlay: () => open(d.parent) })] : []),
      ...d.folders.map(name => stationRow({ title: name, info: "▸", onPlay: () => open(d.path ? `${d.path}/${name}` : name) })),
      ...d.files.map(name => stationRow({ title: name.replace(/\.[^.]+$/, ""),
        active: mine && state.detail.path === d.path && state.detail.file === name, onPlay: play(name, false) })),
      ...(!d.missing && !d.folders.length && !d.files.length ? [hint(t.noMusic)] : []));
    view.scrollTop = top;
  },
  onState() { this.draw(); },
};

/* ---------- audiobooks ---------- */

const audiobooksView = {
  title: t.audiobooks,
  tab: "myBooks",
  typing: false,
  shelf: [],
  popular: null,
  results: [],
  query: "",
  error: null,
  async render() {
    ({ shelf: this.shelf } = await api("/api/audiobooks"));
    this.draw();
    if (!this.shelf.length && this.popular === null) {   // an empty shelf shows what others hear
      try { this.popular = await api("/api/audiobooks/search?q="); } catch (e) { this.popular = []; }
      if (current === this) this.draw();
    }
  },
  async load(query) {
    this.results = null;
    this.error = null;
    this.draw();
    try { this.results = await api("/api/audiobooks/search?q=" + encodeURIComponent(query)); }
    catch (e) { this.results = []; this.error = e.message; }
    if (current === this) this.draw();
  },
  draw() {
    const tabButton = id => h("button", { className: this.tab === id ? "on" : "", textContent: t[id],
      onclick: () => { Object.assign(this, { tab: id, typing: id === "search" && !this.results.length }); this.draw(); } });
    const parts = [h("div", { className: "tabs" }, tabButton("myBooks"), tabButton("search"))];
    const row = b => stationRow({ title: b.title, info: [b.author, b.language].filter(Boolean).join(" · "), onPlay: () => episodes.open(b, true) });
    if (this.tab === "search") {
      const input = h("input", { type: "search", value: this.query, placeholder: t.search, enterKeyHint: "search" });
      const run = () => { this.query = input.value.trim(); this.typing = false; if (this.query) this.load(this.query); else this.draw(); };
      input.oninput = () => { this.query = input.value; };
      input.onkeydown = e => { if (e.key === "Enter") run(); };
      parts.push(h("div", { className: "toolbar" }, input, h("button", { className: "primary", textContent: t.go, onclick: run })));
      if (keyboardWanted()) {
        if (this.typing) {
          input.inputMode = "none";
          view.replaceChildren(...parts, keyboard(input, run));
          return;
        }
        input.onfocus = () => { this.typing = true; this.draw(); };
      }
      if (this.results === null) parts.push(hint(t.loading));
      else if (this.error) parts.push(hint(say(this.error)));
      else if (!this.results.length && this.query) parts.push(hint(t.noResults));
      else parts.push(...this.results.map(row));
    } else if (this.shelf.length) parts.push(...this.shelf.map(row));
    else parts.push(hint(t.noBooks), ...(this.popular || []).map(row));
    const top = view.scrollTop;
    view.replaceChildren(...parts);
    view.scrollTop = top;
  },
};

/* ---------- satellite passes ---------- */

const satellitesView = {
  title: t.satellites,
  data: null,
  timer: null,
  ticker: null,
  async render() {
    view.replaceChildren(hint(t.loading));
    try { this.data = await api("/api/satellites"); }
    catch (e) {
      view.replaceChildren(hint(e.message === "no location set" ? t.needLocation : say(e.message)));
      return;
    }
    if (current !== this) return;
    this.draw();
    clearInterval(this.ticker);
    this.ticker = setInterval(() => this.draw(), 20e3);                    // the countdowns
    clearTimeout(this.timer);
    this.timer = setTimeout(() => { if (current === this) this.render(); }, 10 * 60e3);
  },
  leave() { clearInterval(this.ticker); clearTimeout(this.timer); },
  draw() {
    const now = Date.now() / 1000, clock = unix => new Date(unix * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const point = degrees => t.compass[Math.round(degrees / 45) % 8];
    const coming = this.data.passes.filter(p => p.set > now);
    const top = view.scrollTop;
    view.replaceChildren(
      ...(this.data.orbits_age > 72 ? [h("p", { className: "label", textContent: t.orbitsOld.replace("{n}", this.data.orbits_age) })] : []),
      ...(state.caps.sdr ? [h("p", { className: "label", textContent: t.tapToListen })] : []),
      ...(coming.length ? coming.map(p => stationRow({
        title: `${p.name} · ${clock(p.rise)}–${clock(p.set)}`, active: p.rise <= now,
        info: [p.rise <= now ? t.passNow : `${t.passIn} ${clockTime(p.rise - now)}`, `${t.highest} ${p.highest}°`,
          `${point(p.from)} → ${point(p.to)}`, `${p.mhz.toFixed(3)} MHz`].join(" · "),
        onPlay: () => { if (state.caps.sdr) api("/api/tuner/tune", { hz: Math.round(p.mhz * 1e6), mode: p.mode, label: p.name }); },
      })) : [hint(t.noPasses)]));
    view.scrollTop = top;
  },
};

/* ---------- APRS ---------- */

const aprsView = {
  title: t.aprs,
  map: null,
  markers: new Map(),
  centred: false,
  box: h("div", { className: "map" }),
  info: h("div", { className: "map-info" }),
  list: h("div", { className: "map-list", hidden: true }),
  async render() {
    const toggle = h("button", { className: "map-action", textContent: t.list, onclick: () => {
      this.list.hidden = !this.list.hidden;
      toggle.classList.toggle("on", !this.list.hidden);
    } });
    view.classList.add("flush");
    view.replaceChildren(this.box, this.info, this.list, toggle);
    await loadLeaflet();
    if (!this.map) {
      this.map = L.map(this.box).setView([51, 10], 6);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 16, attribution: "© OpenStreetMap" }).addTo(this.map);
    }
    this.map.invalidateSize();
    if (state.source !== "aprs") await api("/api/aprs/start", {});
    this.poll();
  },
  leave() {
    view.classList.remove("flush");
    clearTimeout(this.timer);
  },
  async poll() {
    if (current !== this) return;
    try { this.update(await api("/api/aprs/stations")); } catch (e) { /* the next poll tries again */ }
    this.timer = setTimeout(() => this.poll(), 4000);
  },
  update({ stations, location, mhz }) {
    this.info.textContent = `${stations.length} ${t.aprsSeen} · ${mhz.toFixed(3)} MHz`;
    if (!this.centred && (location || stations.length)) {
      if (location) this.map.setView(location, 9);
      else this.map.fitBounds(stations.map(s => [s.lat, s.lon]), { maxZoom: 11, padding: [40, 40] });
      this.centred = true;
    }
    const seen = new Set();
    for (const s of stations) {
      seen.add(s.call);
      const icon = L.divIcon({ className: "plane", iconSize: [28, 28],
        html: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/></svg><span></span>` });
      let marker = this.markers.get(s.call);
      if (!marker) this.markers.set(s.call, marker = L.marker([s.lat, s.lon], { icon }).addTo(this.map));
      marker.setLatLng([s.lat, s.lon]);
      marker.getElement().querySelector("span").textContent = s.call;
    }
    for (const [call, marker] of this.markers) {
      if (!seen.has(call)) { marker.remove(); this.markers.delete(call); }
    }
    const km = s => location ? distanceKm(location, [s.lat, s.lon]) : Infinity;
    this.list.replaceChildren(...[...stations].sort((a, b) => a.seen - b.seen).map(s => stationRow({
      title: s.call, info: [s.comment, km(s) < Infinity ? `${km(s).toFixed(1)} km` : null].filter(Boolean).join(" · "),
      onPlay: () => this.map.panTo([s.lat, s.lon]) })));
  },
};

/* ---------- spots: who is on the air ---------- */

const spotTime = unix => unix ? new Date(unix * 1000).toISOString().slice(11, 16) + " UTC" : "";
// Refreshes itself every minute while it is open. A tap on a spot tunes the receiver there.
const spotsView = {
  title: t.spots,
  kind: "dx",
  band: "",
  data: null,
  error: null,
  timer: null,
  async render() {
    this.draw();
    await this.load();
  },
  async load() {
    clearTimeout(this.timer);
    try { this.data = await api("/api/spots?kind=" + this.kind); this.error = null; }
    catch (e) { this.error = e.message; }
    if (current !== this) return;
    this.draw();
    this.timer = setTimeout(() => this.load(), 60e3);
  },
  leave() { clearTimeout(this.timer); },
  draw() {
    const tab = (id, label) => h("button", { className: this.kind === id ? "on" : "", textContent: label,
      onclick: () => { Object.assign(this, { kind: id, data: null, band: "" }); this.render(); } });
    const parts = [h("div", { className: "tabs" }, tab("dx", t.dxCluster), tab("pota", "POTA"))];
    const spots = this.data ? this.data.spots : [];
    const bands = [...new Set(spots.map(s => s.band).filter(Boolean))].sort((a, b) => parseFloat(b) * (b.endsWith("cm") ? 0.01 : 1)
      - parseFloat(a) * (a.endsWith("cm") ? 0.01 : 1));
    if (bands.length > 1) {
      parts.push(h("div", { className: "toolbar wrap" }, ...["", ...bands].map(band => h("button", {
        className: this.band === band ? "on" : "", textContent: band || t.allBands, onclick: () => { this.band = band; this.draw(); } }))));
    }
    if (this.error && !this.data) parts.push(hint(say(this.error)));
    else if (!this.data) parts.push(hint(t.loading));
    else {
      const shown = spots.filter(s => !this.band || s.band === this.band);
      parts.push(h("p", { className: "label", textContent: [this.data.source,
        this.data.age ? `${t.staleSince} ${Math.round(this.data.age / 60)} ${t.minutes}` : null,
        state.caps.sdr ? t.tapToListen : null].filter(Boolean).join(" · ") }));
      if (!shown.length) parts.push(hint(t.noneFound));
      for (const s of shown) {
        parts.push(stationRow({
          title: `${s.dx} · ${s.khz >= 30000 ? (s.khz / 1000).toFixed(3) + " MHz" : s.khz.toFixed(1) + " kHz"}${s.mode ? " · " + s.mode : ""}`,
          info: [s.where, s.comment, s.spotter ? `de ${s.spotter}` : null, spotTime(s.time)].filter(Boolean).join(" · "),
          onPlay: () => { if (state.caps.sdr) api("/api/tuner/tune", { hz: Math.round(s.khz * 1000),
            mode: s.mode === "FM" ? "nfm" : s.mode === "AM" ? "am" : s.khz < 10000 && !["FT8", "FT4", "CW", "RTTY", "PSK", "JS8"].includes(s.mode) ? "lsb" : "usb",
            label: `${s.dx} ${s.khz} kHz` }); },
        }));
      }
    }
    const top = view.scrollTop;
    view.replaceChildren(...parts);
    view.scrollTop = top;
  },
};

/* ---------- logbook ---------- */

const utcStamp = unix => new Date(unix * 1000).toISOString().slice(0, 16).replace("T", " ");
const qsoLog = {
  title: t.qso,
  data: null,
  note: "",
  async render() {
    this.data = await api("/api/qso");
    const d = this.data, remote = !["localhost", "127.0.0.1"].includes(location.hostname);
    const save = kind => async () => {
      try { this.note = `${t.savedTo} ${(await api("/api/qso/export", { kind })).path}`; } catch (e) { this.note = say(e.message); }
      this.render();
    };
    const top = view.scrollTop;
    view.replaceChildren(
      h("div", { className: "toolbar wrap" },
        h("button", { className: "primary", textContent: t.newQso, onclick: () => qsoForm.open(null) }),
        h("button", { textContent: `${t.myCall}: ${d.callsign || "–"}`, onclick: () => textPrompt.ask({
          title: t.myCall, label: t.myCall, value: d.callsign, origin: this,
          done: value => api("/api/settings", { key: "callsign", value }) }) }),
        h("button", { className: d.swl ? "on" : "", textContent: `${t.listener}: ${d.swl ? t.on : t.off}`,
          onclick: async () => { await api("/api/settings", { key: "swl", value: !d.swl }); this.render(); } }),
        h("button", { textContent: t.exportAdif, disabled: !d.entries.length, onclick: save("adi") }),
        h("button", { textContent: t.exportCsv, disabled: !d.entries.length, onclick: save("csv") }),
        ...(remote && d.entries.length ? [h("a", { className: "button", href: "/api/qso/log.adi", textContent: `${t.download} (ADIF)` })] : [])),
      ...(this.note ? [h("p", { className: "label", textContent: this.note })] : []),
      ...(d.entries.length ? d.entries.map(e => stationRow({
        title: `${e.call} · ${e.mhz ? e.mhz.toFixed(3) + " MHz" : e.band} ${e.mode}`,
        info: [utcStamp(e.time) + " UTC", [e.rst_sent, d.swl ? null : e.rst_rcvd].filter(Boolean).join("/"),
          e.worked ? `→ ${e.worked}` : null, e.name, e.qth || e.locator].filter(Boolean).join(" · "),
        onPlay: () => qsoForm.open(e),
      })) : [hint(t.noQsos)]));
    view.scrollTop = top;
  },
};

// One entry. Text is typed one field at a time, each with the on-screen keyboard; band and mode are tapped.
const qsoForm = {
  title: t.newQso,
  entry: null,
  open(entry) {
    if (entry) this.entry = { ...entry };
    else {
      const heard = state.source === "tuner" && state.detail.hz ? state.detail : null;   // log what the receiver is tuned to
      const mode = heard ? { nfm: "FM", wfm: "FM", am: "AM", usb: "SSB", lsb: "SSB" }[heard.mode] : pref("qso_mode", "SSB");
      this.entry = { call: "", mhz: heard ? heard.hz / 1e6 : Number(pref("qso_mhz", "145.5")), band: heard ? "" : pref("qso_band", "2m"),
        mode, rst_sent: mode === "CW" ? "599" : "59", rst_rcvd: mode === "CW" ? "599" : "59",
        name: "", qth: "", locator: "", notes: "", worked: "", time: Math.floor(Date.now() / 1000) };
    }
    show(this);
  },
  render() {
    const e = this.entry, d = qsoLog.data || { bands: {}, modes: [], swl: false };
    const note = h("p", { className: "label" });
    const text = (key, label, options = {}) => h("button", { textContent: `${label}: ${e[key] || "–"}`,
      onclick: () => textPrompt.ask({ title: label, label, value: String(e[key] || ""), origin: this, numbers: options.numbers,
        done: value => { e[key] = options.upper ? value.toUpperCase() : options.number ? Number(value.replace(",", ".")) || 0 : value; } }) });
    const top = view.scrollTop;
    view.replaceChildren(
      h("div", { className: "toolbar wrap" },
        text("call", t.callSign, { upper: true }),
        h("button", { textContent: `${t.timeUtc}: ${utcStamp(e.time)}`, onclick: () => { e.time = Math.floor(Date.now() / 1000); this.render(); } }),
        text("mhz", t.frequencyMhz, { number: true, numbers: true })),
      h("p", { className: "label", textContent: t.bandLabel }),
      h("div", { className: "toolbar wrap" }, ...Object.keys(d.bands).map(band => h("button", {
        className: e.band === band ? "on" : "", textContent: band,
        onclick: () => { e.band = band; e.mhz = d.bands[band]; this.render(); } }))),
      h("p", { className: "label", textContent: t.modeLabel }),
      h("div", { className: "toolbar wrap" }, ...d.modes.map(mode => h("button", {
        className: e.mode === mode ? "on" : "", textContent: mode === "DIGITALVOICE" ? "DV" : mode,
        onclick: () => {
          const report = m => m === "CW" || m === "RTTY" || m === "PSK" ? "599" : "59";
          if (e.rst_sent === report(e.mode)) e.rst_sent = report(mode);   // only where nobody typed something else
          if (e.rst_rcvd === report(e.mode)) e.rst_rcvd = report(mode);
          e.mode = mode;
          this.render();
        } }))),
      h("div", { className: "toolbar wrap" },
        text("rst_sent", d.swl ? t.rstHeard : t.rstSent, { numbers: true }),
        ...(d.swl ? [text("worked", t.workedStation, { upper: true })] : [text("rst_rcvd", t.rstRcvd, { numbers: true })]),
        text("name", t.opName), text("qth", t.qth), text("locator", t.locator, { upper: true }), text("notes", t.notes)),
      note,
      h("div", { className: "toolbar wrap" },
        h("button", { className: "primary", textContent: t.saveEntry, onclick: async () => {
          try { await api("/api/qso", e); } catch (error) { note.textContent = say(error.message); return; }
          setPref("qso_band", e.band); setPref("qso_mode", e.mode); setPref("qso_mhz", e.mhz);
          show(qsoLog);
        } }),
        ...(e.id ? [h("button", { textContent: t.deleteEntry, onclick: async () => { await api("/api/qso/delete", { id: e.id }); show(qsoLog); } })] : [])));
    view.scrollTop = top;
  },
  back() { show(qsoLog); return true; },
};

/* ---------- switching the computer off ---------- */

// A question over whatever is on screen, with one button per answer; a tap beside it or on the
// last button leaves everything as it is.
function ask(text, answers) {
  const close = () => box.remove();
  const box = h("div", { className: "ask", onclick: e => { if (e.target === box) close(); } },
    h("div", {}, h("p", { textContent: text }),
      h("div", { className: "toolbar wrap center" },
        ...answers.map(([label, action, kind]) => h("button", { className: kind || "", textContent: label,
          onclick: () => { close(); if (action) action(); } })))));
  document.body.append(box);
}

// From the corner of the start page, so nobody has to pull the plug; never without asking first.
function askPower() {
  const run = action => () => api("/api/device/power", { action }).catch(error => ask(say(error.message), [[t.ok]]));
  ask(t.powerAsk, [[t.shutDown, run("poweroff"), "primary"], [t.restart, run("reboot")], [t.cancel]]);
}

/* ---------- the gallery's pictures ---------- */

// Add and delete pictures through the interface, so it also works from a phone or another
// computer by remote control. Pictures are sent one at a time: a phone's photo has several
// megabytes, and one that fails should not take the others with it.
// what the file chooser offers for a video; some endings no browser counts among the videos by itself
const VIDEO_FILES = "video/*,.mkv,.mov,.avi,.wmv,.flv,.3gp,.mts,.m2ts,.ts,.mpg,.mpeg,.vob,.ogv,.webm,.m4v,.divx,.mxf";
const galleryManage = {
  title: t.managePictures,
  busy: false,
  list: [],
  chosen: new Set(),
  confirm: false,
  note: "",
  async render() {
    const g = await loadGallery(true);
    this.list = await api("/api/gallery/pictures");
    this.chosen = new Set([...this.chosen].filter(name => this.list.some(p => p.name === name)));
    this.draw(g);
  },
  draw(g = galleryInfo) {
    const demo = !g || !g.folder;
    const file = h("input", { type: "file", accept: "image/*", multiple: true, hidden: true, onchange: async () => {
      const files = [...file.files];
      let added = 0;
      for (const [i, picture] of files.entries()) {
        this.note = t.uploading(i + 1, files.length);
        this.draw();
        const form = new FormData();
        form.append("file", picture, picture.name);
        try {
          const reply = await fetch("/api/gallery/upload", { method: "POST", body: form });
          if (reply.ok) added++;
        } catch (e) { /* counted below */ }
      }
      this.note = [t.picturesAdded(added), added < files.length ? t.picturesFailed(files.length - added) : ""].filter(Boolean).join(" · ");
      this.render();
    } });
    // A video goes alone, and with its progress: it has many times the size of a picture, and the
    // service then needs a while to make the clip of it.
    const video = h("input", { type: "file", accept: VIDEO_FILES, hidden: true, onchange: () => {
      const [chosen] = video.files, form = new FormData(), request = new XMLHttpRequest();
      if (!chosen) return;
      const tell = text => { this.note = text; const line = $("gallery-note"); if (line) line.textContent = text; else this.draw(); };
      form.append("file", chosen, chosen.name);
      this.busy = true;
      tell(t.videoSending(0));
      request.upload.onprogress = e => { if (e.lengthComputable) tell(t.videoSending(Math.floor(e.loaded / e.total * 100))); };
      request.upload.onload = () => tell(t.videoConverting);
      request.onloadend = () => {
        let reply = {};
        try { reply = JSON.parse(request.responseText); } catch (e) { /* no answer at all */ }
        this.busy = false;
        this.note = request.status === 200 ? t.videoAdded : say(reply.error || "a service on the internet cannot be reached");
        if (current === this) this.render();
      };
      request.open("POST", "/api/gallery/upload");
      request.send(form);
    } });
    const top = view.scrollTop;
    view.replaceChildren(
      h("p", { className: "label", textContent: demo ? t.demoPictures : `${g.folder} · ${this.list.length} ${t.pictures}` }),
      h("div", { className: "toolbar wrap" }, file, video,
        h("button", { className: "primary", textContent: t.addPictures, disabled: this.busy, onclick: () => file.click() }),
        ...(g && g.video ? [h("button", { textContent: t.addVideo, disabled: this.busy, onclick: () => video.click() })] : []),
        ...(this.chosen.size ? [h("button", { className: this.confirm ? "primary" : "", textContent: this.confirm ? t.sure : t.deleteChosen(this.chosen.size),
          onclick: async () => {
            if (!this.confirm) { this.confirm = true; return this.draw(); }
            this.confirm = false;
            for (const name of this.chosen) await api("/api/gallery/delete", { name }).catch(() => {});
            this.chosen.clear();
            this.note = "";
            this.render();
          } })] : [])),
      ...(this.note ? [h("p", { className: "label", id: "gallery-note", textContent: this.note })] : []),
      h("p", { className: "explain", textContent: [demo ? t.manageDemo : t.manageHint, g && g.video ? t.videoHint : ""].filter(Boolean).join(" ") }),
      h("div", { className: "thumbs" }, ...this.list.map(p => h("button", {
        className: [this.chosen.has(p.name) ? "on" : "", p.clip ? "clip" : ""].join(" ").trim(), title: p.name, disabled: demo,
        onclick: () => { this.chosen[this.chosen.has(p.name) ? "delete" : "add"](p.name); this.confirm = false; this.draw(); },
      }, h("img", { src: `/api/gallery/picture/${p.index}?w=240&h=240&v=${encodeURIComponent(p.name)}`, loading: "lazy", alt: p.name })))));
    view.scrollTop = top;
  },
  back() { show(gallerySettings); return true; },
};

/* ---------- notes ---------- */

// Short notes: a line or a few. The newest stands first, pinned ones above it.
const notesView = {
  title: t.notes,
  list: [],
  note: "",
  async render() {
    this.list = await api("/api/notes");
    const write = () => textPrompt.ask({ title: t.noteNew, label: t.noteText, origin: this, done: text => api("/api/notes", { text }) });
    const top = view.scrollTop;
    view.replaceChildren(
      h("div", { className: "toolbar wrap" },
        h("button", { className: "primary", textContent: t.noteNew, onclick: write }),
        h("button", { textContent: t.noteExport, disabled: !this.list.length, onclick: async () => {
          try { this.note = `${t.savedTo} ${(await api("/api/notes/export", {})).path}`; } catch (e) { this.note = say(e.message); }
          this.render();
        } })),
      ...(this.note ? [h("p", { className: "label", textContent: this.note })] : []),
      ...(this.list.length ? this.list.map(n => {
        const row = stationRow({ title: n.text, info: [n.pinned ? t.notePinned : "", timeOf(n.changed)].filter(Boolean).join(" · "),
          onPlay: () => noteView.open(n) });
        row.classList.add("tall", "text");
        return row;
      }) : [hint(t.noteNone)]));
    view.scrollTop = top;
  },
};

// One note in full, with what can be done to it.
const noteView = {
  title: t.noteText,
  entry: null,
  confirm: false,
  open(entry) { this.entry = entry; this.confirm = false; show(this); },
  render() {
    const n = this.entry;
    const save = async change => { this.entry = await api("/api/notes", { ...n, ...change }); this.render(); };
    view.replaceChildren(
      h("p", { className: "sheet", textContent: n.text }),
      h("p", { className: "label", textContent: timeOf(n.changed) }),
      h("div", { className: "toolbar wrap" },
        h("button", { className: "primary", textContent: t.noteEdit, onclick: () => textPrompt.ask({
          title: t.noteEdit, label: t.noteText, value: n.text, origin: this, done: text => save({ text }) }) }),
        h("button", { className: n.pinned ? "on" : "", textContent: `${t.notePin}: ${n.pinned ? t.on : t.off}`, onclick: () => save({ pinned: !n.pinned }) }),
        // deleting takes two taps
        h("button", { className: this.confirm ? "primary" : "", textContent: this.confirm ? t.sure : t.deleteEntry, onclick: async () => {
          if (!this.confirm) { this.confirm = true; return this.render(); }
          await api("/api/notes/delete", { id: n.id });
          show(notesView);
        } })));
  },
  back() { show(notesView); return true; },
};

/* ---------- reminders ---------- */

const isoDay = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const dayWords = iso => new Date(`${iso}T12:00`).toLocaleDateString(lang, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
const reminderWhen = r => [dayWords(r.date), r.time || t.remAllDay, r.repeat ? t.remRepeats[r.repeat] : ""].filter(Boolean).join(" · ");

// What is due stands first with its two answers: done, or later. Then what is to come.
const remindersView = {
  title: t.reminders,
  data: { entries: [], snoozes: [] },
  async render() {
    this.data = await api("/api/reminders");
    this.draw();
  },
  draw() {
    const { entries, snoozes } = this.data;
    const act = (action, body) => async () => { await api(`/api/reminders/${action}`, body); this.render(); };
    const section = (label, list, make) => list.length ? [h("p", { className: "label", textContent: label }), ...list.map(make)] : [];
    const plain = r => {
      const row = stationRow({ title: r.text, info: reminderWhen(r), onPlay: () => reminderForm.open(r) });
      row.classList.add("tall", "text");
      return row;
    };
    const top = view.scrollTop;
    view.replaceChildren(
      h("div", { className: "toolbar wrap" }, h("button", { className: "primary", textContent: t.remNew, onclick: () => reminderForm.open(null) })),
      ...section(t.remDue, entries.filter(r => r.due), r => h("div", { className: "due" },
        h("b", { textContent: r.text }), h("small", { textContent: reminderWhen(r) }),
        h("div", { className: "toolbar wrap" },
          h("button", { className: "primary", textContent: t.remDone, onclick: act("acknowledge", { id: r.id }) }),
          ...snoozes.map(minutes => h("button", { textContent: t.remLater(minutes), onclick: act("snooze", { id: r.id, minutes }) }))))),
      ...section(t.remComing, entries.filter(r => !r.due && !r.done), plain),
      ...section(t.remPast, entries.filter(r => r.done), plain),
      ...(entries.length ? [] : [hint(t.remNone)]));
    view.scrollTop = top;
  },
  onState() { if (current === this) this.render(); },   // one came up or was answered on another screen
};

// One reminder: the text is typed, day and time are stepped, the repeat is tapped.
const reminderForm = {
  title: t.remNew,
  entry: null,
  confirm: false,
  open(entry) {
    this.entry = entry ? { ...entry } : { text: "", date: isoDay(new Date()), time: "", repeat: "" };
    this.confirm = false;
    show(this);
  },
  render() {
    const e = this.entry, note = h("p", { className: "label" });
    const days = count => () => {
      const day = new Date(`${e.date}T12:00`);
      day.setDate(day.getDate() + count);
      e.date = isoDay(day);
      this.render();
    };
    const minutes = count => () => {
      const [hh, mm] = (e.time || "09:00").split(":").map(Number), total = (hh * 60 + mm + (e.time ? count : 0) + 1440) % 1440;
      e.time = `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
      this.render();
    };
    const button = (textContent, onclick, className = "") => h("button", { textContent, onclick, className });
    const top = view.scrollTop;
    view.replaceChildren(
      h("div", { className: "toolbar wrap" }, button(`${t.remText}: ${e.text || "–"}`, () => textPrompt.ask({
        title: t.remText, label: t.remText, value: e.text, origin: this, done: value => { e.text = value; } }))),
      h("p", { className: "label", textContent: `${t.remDay}: ${dayWords(e.date)}` }),
      h("div", { className: "steps" }, button("− 1", days(-1)), button("+ 1", days(1)), button("+ 7", days(7)), button("+ 30", days(30))),
      h("p", { className: "label", textContent: `${t.remTime}: ${e.time || t.remAllDay}` }),
      h("div", { className: "steps" }, button("− 1 h", minutes(-60)), button("− 5 min", minutes(-5)), button("+ 5 min", minutes(5)), button("+ 1 h", minutes(60))),
      h("div", { className: "toolbar wrap" }, button(t.remAllDay, () => { e.time = ""; this.render(); }, e.time ? "" : "on")),
      h("p", { className: "label", textContent: t.remRepeat }),
      h("div", { className: "toolbar wrap" }, ...Object.keys(t.remRepeats).map(repeat =>
        button(t.remRepeats[repeat], () => { e.repeat = repeat; this.render(); }, e.repeat === repeat ? "on" : ""))),
      note,
      h("div", { className: "toolbar wrap" },
        button(t.saveEntry, async () => {
          try { await api("/api/reminders", e); } catch (error) { note.textContent = say(error.message); return; }
          show(remindersView);
        }, "primary"),
        ...(e.id ? [button(this.confirm ? t.sure : t.deleteEntry, async () => {
          if (!this.confirm) { this.confirm = true; return this.render(); }
          await api("/api/reminders/delete", { id: e.id });
          show(remindersView);
        }, this.confirm ? "primary" : "")] : [])));
    view.scrollTop = top;
  },
  back() { show(remindersView); return true; },
};

/* ---------- date, time and time zone of the computer ---------- */

// The system clock, for the case that it is wrong: no network to set it from, or the wrong zone.
const clockView = {
  title: t.clockTitle,
  info: null,
  wanted: null,   // date and time being set by hand
  note: "",
  async render() {
    this.info = await api("/api/device/clock");
    this.draw();
  },
  draw() {
    const c = this.info, now = new Date();
    const change = async body => {
      try { this.info = await api("/api/device/clock", body); this.note = body.zone ? t.clockBrowserHint : ""; this.wanted = null; }
      catch (error) { this.note = say(error.message); }
      this.draw();
    };
    const w = this.wanted || new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes());
    const move = minutes => h("button", {
      textContent: (minutes < 0 ? "− " : "+ ") + (Math.abs(minutes) >= 1440 ? `${Math.abs(minutes) / 1440} d` : Math.abs(minutes) >= 60 ? `${Math.abs(minutes) / 60} h` : `${Math.abs(minutes)} min`),
      disabled: c.auto, onclick: () => { this.wanted = new Date(w.getTime() + minutes * 60e3); this.draw(); },
    });
    const shown = w.toLocaleString(lang, { weekday: "short", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
    view.replaceChildren(
      h("div", { className: "dial small", textContent: shown }),
      h("div", { className: "toolbar wrap" },
        h("button", { textContent: `${t.clockZone}: ${c.zone || "–"}`, onclick: () => zoneView.open() }),
        c.can_auto ? h("button", { className: c.auto ? "on" : "", textContent: `${t.clockAuto}: ${c.auto ? t.on : t.off}`,
          onclick: () => change({ auto: !c.auto }) }) : null),
      ...(c.auto ? [hint(`${c.synced ? t.clockSynced : t.clockNotSynced}. ${t.clockManualHint}`)] : [
        h("div", { className: "steps" }, move(-1440), move(-60), move(-1), move(1), move(60), move(1440)),
        h("div", { className: "toolbar wrap" }, h("button", {
          className: "primary", textContent: t.clockSet, disabled: !this.wanted,
          onclick: () => change({ time: `${isoDay(w)} ${String(w.getHours()).padStart(2, "0")}:${String(w.getMinutes()).padStart(2, "0")}` }),
        }))]),
      ...(this.note ? [hint(this.note)] : []));
  },
  back() { show(deviceView); return true; },
};

// Time zones are named region/place; first the region is tapped, then the place.
const zoneView = {
  title: t.clockZone,
  zones: [],
  region: null,
  async open() {
    this.zones = await api("/api/device/zones");
    this.region = (clockView.info.zone || "").split("/")[0] || null;
    show(this);
  },
  render() {
    const regions = [...new Set(this.zones.filter(z => z.includes("/")).map(z => z.split("/")[0]))];
    const places = this.zones.filter(z => z.startsWith(`${this.region}/`));
    const pick = async zone => {
      try { clockView.info = await api("/api/device/clock", { zone }); clockView.note = t.clockBrowserHint; }
      catch (error) { clockView.note = say(error.message); }
      show(clockView);
    };
    view.replaceChildren(
      h("p", { className: "label", textContent: t.clockRegion }),
      h("div", { className: "toolbar wrap" },
        ...regions.map(region => h("button", { className: region === this.region ? "on" : "", textContent: region,
          onclick: () => { this.region = region; this.render(); view.scrollTop = 0; } })),
        h("button", { className: clockView.info.zone === "UTC" ? "on" : "", textContent: "UTC", onclick: () => pick("UTC") })),
      h("p", { className: "label", textContent: this.region || "" }),
      h("div", { className: "toolbar wrap" }, ...places.map(zone => h("button", {
        className: zone === clockView.info.zone ? "on" : "", textContent: zone.slice(this.region.length + 1).replace(/_/g, " "),
        onclick: () => pick(zone) }))));
  },
  back() { show(clockView); return true; },
};

/* ---------- radio survey ---------- */

// The service names what it found in English; these are the German names.
const SURVEY_DE = {
  "Medium wave broadcast": "Mittelwelle Rundfunk", "broadcast": "Rundfunk", "amateur": "Amateurfunk", "CB radio": "CB-Funk",
  "FM broadcast": "UKW-Rundfunk", "Air navigation": "Flugnavigation", "Air band voice": "Flugfunk (Sprache)",
  "Weather satellites": "Wettersatelliten", "Marine VHF": "Seefunk", "Business and public radio": "Betriebs- und Behördenfunk",
  "DAB+ broadcast": "DAB+", "TETRA (authorities)": "TETRA (Behörden)", "ISM 433 MHz (remotes, sensors)": "ISM 433 MHz (Fernbedienungen, Sensoren)",
  "Business radio": "Betriebsfunk", "Television (DVB-T2)": "Fernsehen (DVB-T2)", "Mobile phones": "Mobilfunk",
  "ISM 868 MHz (sensors, LoRa)": "ISM 868 MHz (Sensoren, LoRa)", "Air navigation (DME, ADS-B)": "Flugnavigation (DME, ADS-B)",
  "Satellite navigation": "Satellitennavigation", "calling": "Anruf", "repeater outputs": "Relais-Ausgaben", "channel": "Kanal",
  "Air band emergency": "Flugfunk-Notfrequenz", "Marine": "Seefunk", "Receiver's own oscillator": "Eigener Oszillator des Empfängers",
};
const surveyName = name => lang !== "de" ? name
  : Object.entries(SURVEY_DE).sort((a, b) => b[0].length - a[0].length).reduce((text, [en, de]) => text.replace(en, de), name);
// how to listen to a frequency the survey found
const listenMode = (mhz, service = "") => mhz < 30 ? (/amateur/.test(service) ? (mhz < 10 ? "lsb" : "usb") : "am")
  : mhz >= 87.5 && mhz <= 108 ? "wfm" : mhz >= 118 && mhz < 137 ? "am" : "nfm";

const surveyView = {
  title: t.survey,
  range: "all",
  seconds: 300,
  report: null,
  ranges: {},
  note: "",
  wasRunning: false,
  ticker: null,
  async render() {
    ({ ranges: this.ranges, report: this.report } = await api("/api/survey"));
    if (current !== this) return;
    clearInterval(this.ticker);
    this.ticker = setInterval(() => { if (state.source === "survey") this.draw(); }, 1000);
    this.draw();
  },
  leave() { clearInterval(this.ticker); },
  draw() {
    const running = state.source === "survey" && state.detail.survey;
    if (running) {
      const p = running, passed = Math.round(Date.now() / 1000 - p.started);
      view.replaceChildren(
        h("div", { className: "big words", textContent: t.surveyRunning }),
        h("p", { className: "hint", textContent: `${t.surveyRanges[p.range]} · ${p.sweeps} ${t.sweepsDone} · `
          + `${clockTime(passed)}${p.seconds ? " / " + clockTime(p.seconds) : ""}` }),
        h("div", { className: "toolbar center" }, h("button", { textContent: t.cancel, onclick: () => api("/api/stop", {}) })));
      return;
    }
    const top = view.scrollTop;
    const chips = (label, choices, key, name) => [h("p", { className: "label", textContent: label }),
      h("div", { className: "toolbar wrap" }, ...choices.map(c => h("button", {
        className: this[key] === c ? "on" : "", textContent: name(c), onclick: () => { this[key] = c; this.draw(); } })))];
    const TIMES = [0, 60, 300, 900, 1800, 3600];
    view.replaceChildren(
      h("p", { className: "explain", textContent: t.surveyIntro }),
      // "everything" is as wide as the connected stick tunes
      ...chips(t.surveyRange, Object.keys(this.ranges), "range", id => id === "all"
        ? `${t.surveyRanges.all} (${this.ranges.all[0]}–${Math.round(this.ranges.all[1])} MHz)` : t.surveyRanges[id] || id),
      ...chips(t.surveyTime, TIMES, "seconds", s => s ? `${s / 60} ${t.minutes}` : t.oneSweep),
      h("div", { className: "toolbar" }, h("button", { className: "primary", textContent: t.startSurvey, disabled: !state.caps.sdr,
        onclick: async e => {
          e.target.disabled = true;
          try { await api("/api/survey/start", { range: this.range, seconds: this.seconds }); } catch (error) { this.note = say(error.message); this.draw(); }
        } })),
      ...(this.note ? [h("p", { className: "label", textContent: this.note })] : []),
      ...(this.report ? this.reportParts(this.report) : []));
    view.scrollTop = top;
  },
  reportParts(r) {
    const remote = !["localhost", "127.0.0.1"].includes(location.hostname);
    const listen = s => () => api("/api/tuner/tune", { hz: Math.round(s.mhz * 1e6), mode: listenMode(s.mhz, s.service || s.name),
      label: `${s.mhz} MHz` });
    const share = s => `${Math.round(s.share * 100)} ${t.ofSweeps}`;
    const signals = (title, list) => [h("h2", { className: "section", textContent: title }),
      ...(list.length ? list.map(s => stationRow({
        title: `${s.mhz.toFixed(s.width_khz < 10 ? 4 : 3)} MHz`,
        info: [surveyName(s.service), `${s.db} ${t.overNoise}`, `${s.width_khz} kHz`, share(s)].filter(Boolean).join(" · "),
        onPlay: listen(s) })) : [hint(t.noneFound)])];
    return [
      h("h2", { className: "section", textContent: `${t.lastReport}: ${t.surveyRanges[r.range] || r.range}, ${timeOf(r.started)}` }),
      h("p", { className: "explain", textContent: t.surveySummary.replace("{signals}", r.signals).replace("{sweeps}", r.sweeps)
        .replace("{seconds}", Math.round(r.seconds)).replace("{slice}", r.slice_khz) + ". "
        + (r.ghosts ? t.ghostsLeftOut.replace("{n}", r.ghosts) + " " : "")
        + (r.sweeps < 5 ? t.fewSweeps + " " : "") + t.tapToListen }),
      h("div", { className: "toolbar wrap" },
        h("button", { textContent: t.saveReport, onclick: async () => {
          try { this.note = `${t.savedTo} ${(await api("/api/survey/save", {})).path}`; } catch (e) { this.note = say(e.message); }
          this.draw();
        } }),
        ...(remote ? [h("a", { className: "button", href: "/api/survey/report.txt", textContent: t.download })] : [])),
      h("h2", { className: "section", textContent: t.centresTitle }),
      ...(r.centres.length ? r.centres.map(c => stationRow({
        title: `${surveyName(c.name)}`, active: c.share > 0,
        info: `${c.mhz} MHz · ` + (!c.share ? t.quiet : c.steady ? `${t.alwaysCarrier}, ${c.db} ${t.overNoise}`
          : `${t.activeIn} ${share(c)}, ${c.db} ${t.overNoise}`),
        onPlay: listen(c) })) : [hint(t.noneFound)]),
      ...signals(t.nowAndThen, r.now_and_then), ...signals(t.suspectsTitle, r.suspects), ...signals(t.steadyTitle, r.steady),
      h("h2", { className: "section", textContent: t.bandsTitle }),
      ...r.bands.map(b => stationRow({
        title: surveyName(b.name),
        info: `${b.from}–${b.to} MHz · ${b.occupied} ${t.occupiedShare} · ${b.signals} ${t.signalsWord}, ${b.steady} ${t.alwaysWord}`,
        onPlay: b.strongest ? listen({ mhz: b.strongest, service: b.name }) : () => {} })),
    ];
  },
  onState() {
    const running = state.source === "survey";
    if (this.wasRunning && !running) this.render();   // finished or cancelled: fetch the report
    else if (running !== this.wasRunning) this.draw();
    this.wasRunning = running;
  },
};

/* ---------- what the idle screen shows ---------- */

// One kind or several. With several the idle screen changes between them; how long each one stays is set per kind.
const idleMinutes = kind => (state.idle_times || {})[kind] || state.idle_rotate;
const idleContentsView = {
  title: t.idle,
  located: true,
  async render() {
    this.draw();
    this.located = Boolean((await api("/api/location").catch(() => ({ location: true }))).location);
    if (current === this && !this.located) this.draw();
  },
  draw() {
    const chosen = state.idle_contents || ["clock"], ROTATE = [0.25, 0.5, 1, 2, 3, 5, 10, 15, 30, 60];
    view.replaceChildren(h("p", { className: "explain", textContent: t.idleContentsHint }),
      h("div", { className: "toolbar wrap" }, ...Object.keys(t.idleContents).map(kind => h("button", {
        className: chosen.includes(kind) ? "on" : "", textContent: `${t.idleContents[kind]}: ${chosen.includes(kind) ? t.on : t.off}`,
        // the last one cannot be switched off: the idle screen has to show something
        disabled: chosen.includes(kind) && chosen.length === 1,
        onclick: () => api("/api/settings", { key: "idle_contents",
          value: chosen.includes(kind) ? chosen.filter(k => k !== kind) : [...chosen, kind] }),
      }))),
      ...(chosen.includes("weather") && !this.located ? [h("p", { className: "explain", textContent: t.idleNoLocation }),
        h("div", { className: "toolbar wrap" }, h("button", { textContent: `${t.location}: ${t.locationUnset}`, onclick: () => show(locationPicker) }))] : []),
      ...(chosen.length < 2 ? [] : [h("h2", { className: "section", textContent: t.idleTimes }),
        h("div", { className: "toolbar wrap" }, ...chosen.map(kind => h("button", {
          // below a minute the time is told in seconds
          textContent: `${t.idleContents[kind]}: ${idleMinutes(kind) < 1 ? `${idleMinutes(kind) * 60} ${t.seconds}` : `${idleMinutes(kind)} ${t.minutes}`}`,
          onclick: () => api("/api/settings", { key: "idle_times",
            value: { [kind]: ROTATE[(ROTATE.indexOf(idleMinutes(kind)) + 1) % ROTATE.length] } }),
        })))]));
  },
  onState() { this.draw(); },
  back() { show(settings); return true; },
};

/* ---------- which tiles the start screen shows ---------- */

// Every tile but the settings, which are the way back here.
const tilesView = {
  title: t.tiles,
  render() { this.draw(); },
  draw() {
    const c = state.caps, hidden = state.hidden_tiles || [];
    // in the order of the start screen
    const all = [["webradio", t.webradio], ["dab", t.dab], ["fm", t.fm], ["tuner", t.tuner],
      ["podcast", t.podcasts], ["music", t.music], ["audiobooks", t.audiobooks], ["media", t.media], ...(c.bluetooth ? [["bluetooth", t.bluetooth]] : []),
      ["news", t.news], ["weather", t.weather], ["calendar", t.calendar], ["gallery", t.gallery], ["smarthome", t.smart], ["alarm", t.alarm], ["timer", t.timer], ["notes", t.notes], ["reminders", t.reminders],
      ...(state.ham === false ? [] : [["adsb", t.adsb], ["ais", t.ais], ["sensors", t.sensors], ["aprs", t.aprs], ["propagation", t.propagation], ["spots", t.spots], ["satellites", t.satellites], ["qso", t.qso], ["survey", t.survey],
        ...c.apps.map(a => [a.id, a.name])])];
    const top = view.scrollTop;
    view.replaceChildren(h("p", { className: "explain", textContent: t.tilesHint }),
      h("div", { className: "toolbar" }, h("button", { className: state.ham === false ? "" : "on",
        textContent: `${t.hamTiles}: ${state.ham === false ? t.off : t.on}`,
        onclick: () => api("/api/settings", { key: "ham", value: state.ham === false }) })),
      h("p", { className: "label", textContent: t.hamHint }),
      h("div", { className: "toolbar wrap" }, ...all.map(([id, name]) => h("button", {
        className: hidden.includes(id) ? "" : "on", textContent: `${name}: ${hidden.includes(id) ? t.hiddenTile : t.shown}`,
        onclick: () => api("/api/settings", { key: "hidden_tiles",
          value: hidden.includes(id) ? hidden.filter(x => x !== id) : [...hidden, id] }),
      }))));
    view.scrollTop = top;
  },
  onState() { this.draw(); },
  back() { show(settings); return true; },
};

/* ---------- verse of the day ---------- */

// The settings follow the Bible Verse Widget: the curated list or the Herrnhuter Losungen,
// the translation, whether the reference is shown. The Losungen are not part of RadioKiosk;
// their year file is downloaded from losungen.de and imported here.
const verseSettings = {
  title: t.verse,
  note: "",
  async render() {
    const [v, net] = await Promise.all([api("/api/verse"), api("/api/settings")]), year = new Date().getFullYear();
    const set = async (key, value) => { await api("/api/verse", { key, value }); this.render(); };
    const chips = (label, key, names) => [h("p", { className: "label", textContent: label }),
      h("div", { className: "toolbar wrap" }, ...Object.keys(names).map(value => h("button", {
        className: v[key] === value ? "on" : "", textContent: names[value], onclick: () => set(key, value) })))];
    const imported = async request => {
      try { this.note = `${t.losungenImported} ${(await request).years.join(", ")}`; } catch (e) { this.note = say(e.message); }
      this.render();
    };
    // a file chosen in the browser, which is the easy way from a phone or laptop
    const file = h("input", { type: "file", accept: ".zip,.xml", hidden: true, onchange: () => {
      if (!file.files.length) return;
      const form = new FormData();
      form.append("file", file.files[0]);
      imported(fetch("/api/verse/import", { method: "POST", body: form }).then(async r => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error);
        return data;
      }));
    } });
    const top = view.scrollTop;
    view.replaceChildren(
      h("p", { className: "explain", textContent: t.verseIntro }),
      ...chips(t.verseSource, "source", t.verseSources),
      ...chips(t.verseTranslation, "translation", t.verseTranslations),
      h("div", { className: "toolbar wrap" },
        h("button", { className: v.reference ? "on" : "", textContent: `${t.verseReference}: ${v.reference ? t.on : t.off}`,
          onclick: () => set("reference", !v.reference) })),
      h("h2", { className: "section", textContent: t.verseSources.losungen }),
      h("p", { className: "explain", textContent: t.losungenHow }),
      // the way nobody finds by themselves: through the phone that downloaded the file
      h("p", { className: "explain" }, t.losungenPhone, h("br"), h("b", { textContent: net.addresses.join("  ·  ") }), h("br"),
        net.remote ? t.losungenPhoneOn : t.losungenPhoneOff),
      h("p", { className: "label", textContent: v.years.includes(year) ? `${t.losungenThere} ${v.years.join(", ")}`
        : `${t.losungenMissing} ${year}` + (v.years.length ? ` (${t.losungenThere} ${v.years.join(", ")})` : "") }),
      h("div", { className: "toolbar wrap" }, file,
        h("button", { textContent: t.losungenUpload, onclick: () => file.click() }),
        h("button", { textContent: t.losungenFolder, onclick: async () => {
          await loadGallery();
          folderPicker.open(galleryInfo ? galleryInfo.places[0] : "~", { origin: this,
            pick: folder => imported(api("/api/verse/import", { folder })) });
        } })),
      ...(this.note ? [h("p", { className: "label", textContent: this.note })] : []),
      h("h2", { className: "section", textContent: t.today }),
      ...v.texts.flatMap(x => [h("p", { className: "explain", textContent: x.text }),
        ...(v.reference ? [h("p", { className: "label", textContent: x.ref })] : [])]),
      h("p", { className: "label", textContent: v.credit }));
    view.scrollTop = top;
  },
  back() { show(settings); return true; },
};

/* ---------- calendar ---------- */

// What the subscribed calendars hold for the coming weeks, day by day. The calendars themselves
// are kept elsewhere (a phone, a town's web site); here they are only read.
const dayStart = date => new Date(date).setHours(0, 0, 0, 0);
function dayName(iso) {
  const days = Math.round((dayStart(iso) - dayStart(Date.now())) / 86400000);
  const date = new Date(iso).toLocaleDateString(lang, { weekday: "long", day: "numeric", month: "long" });
  return days >= 0 && days <= 1 ? `${[t.today, t.tomorrow][days]} · ${date}` : date;
}
const eventTime = e => e.all_day ? t.remAllDay : new Date(e.start).toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" });
const agendaView = {
  title: t.calendar,
  data: null,
  async render() {
    this.draw();
    try { this.data = await api("/api/calendar"); } catch (e) { this.data = { events: [], calendars: [] }; }
    if (current === this) this.draw();
  },
  draw() {
    const d = this.data;
    if (!d) { view.replaceChildren(hint(t.loading)); return; }
    const parts = [];
    if (!d.calendars.length) {
      parts.push(h("p", { className: "explain", textContent: t.calendarIntro }),
        h("div", { className: "toolbar center" }, h("button", { className: "primary", textContent: t.calendarAdd, onclick: () => show(agendaCalendars) })));
    } else {
      let day = "";
      for (const e of d.events) {
        if (e.start.slice(0, 10) !== day) {
          day = e.start.slice(0, 10);
          parts.push(h("p", { className: "label", textContent: dayName(e.start) }));
        }
        parts.push(h("div", { className: "row" }, h("div", { className: "texts event" }, h("b", { textContent: `${eventTime(e)}  ${e.title}` }),
          h("small", { textContent: [e.place, d.calendars.length > 1 ? e.calendar : null].filter(Boolean).join(" · ") }))));
      }
      if (!d.events.length) parts.push(hint(t.calendarEmpty));
      parts.push(h("div", { className: "toolbar wrap" },
        h("button", { textContent: t.calendarManage, onclick: () => show(agendaCalendars) }),
        h("button", { textContent: t.calendarRefresh, onclick: async () => {
          try { this.data = await api("/api/calendar/refresh", {}); } catch (e) { /* the list stays */ }
          if (current === this) this.draw();
        } })));
    }
    const top = view.scrollTop;
    view.replaceChildren(...parts);
    view.scrollTop = top;
  },
};

// The calendars that are read: a name and the address the calendar gives for subscribing.
const agendaCalendars = {
  title: t.calendarManage,
  note: "",
  async render() {
    let d;
    try { d = await api("/api/calendar"); } catch (e) { d = { calendars: [] }; }
    if (current !== this) return;
    const add = () => textPrompt.ask({ title: t.calendarAdd, label: t.calendarName, origin: this, done: async name => {
      // the address is asked for on its own page; the name is kept until then
      setTimeout(() => textPrompt.ask({ title: t.calendarAdd, label: t.calendarAddress, origin: this,
        done: url => api("/api/calendar/add", { name, url }) }), 0);
    } });
    view.replaceChildren(
      h("p", { className: "explain", textContent: t.calendarIntro }),
      ...d.calendars.map(c => stationRow({ title: c.name, info: c.problem ? say(c.problem) : c.url.replace(/^https?:\/\//, "").slice(0, 60),
        onPlay: () => {}, starred: true, onStar: () => ask(`${t.calendarRemove} „${c.name}“?`, [[t.remove, async () => {
          await api("/api/calendar/remove", { id: c.id });
          if (current === this) this.render();
        }, "primary"], [t.cancel]]) })),
      h("div", { className: "toolbar" }, h("button", { className: "primary", textContent: t.calendarAdd, onclick: add })),
      h("p", { className: "label", textContent: t.calendarHint }));
  },
  back() { show(agendaView); return true; },
};

/* ---------- smart home ---------- */

// Fields that show what an address answers, and switches that call one. What stands behind the
// addresses (Home Assistant, a Shelly, anything that speaks HTTP) is none of RadioKiosk's business.
const smartView = {
  title: t.smart,
  items: null,
  note: "",
  editing: false,
  timer: null,
  async render() {
    this.draw();
    await this.load();
    clearInterval(this.timer);   // the values are asked for again while the tile is open
    this.timer = setInterval(() => { if (!this.editing) this.load(); }, 30000);
  },
  async load() {
    try { this.items = await api("/api/smarthome"); } catch (e) { this.items = this.items || []; }
    if (current === this) this.draw();
  },
  async press(item) {
    this.note = "";
    try { this.items = await api("/api/smarthome/press", { id: item.id }); this.note = `${item.name}: ${t.smartDone}`; }
    catch (e) { this.note = `${item.name}: ${say(e.message)}`; }
    if (current === this) this.draw();
  },
  draw() {
    if (!this.items) { view.replaceChildren(hint(t.loading)); return; }
    const fields = this.items.filter(i => i.kind === "field"), switches = this.items.filter(i => i.kind === "switch");
    const parts = [];
    if (!this.items.length) parts.push(h("p", { className: "explain", textContent: t.smartIntro }));
    if (this.editing) {
      parts.push(h("p", { className: "label", textContent: t.smartEditHint }),
        ...this.items.map(i => stationRow({ title: i.name, info: `${t.smartKinds[i.kind]} · ${i.url.replace(/^https?:\/\//, "").slice(0, 50)}`,
          onPlay: () => smartForm.open(i) })));
    } else {
      if (fields.length) parts.push(h("div", { className: "smart-fields" }, ...fields.map(f => h("div", { className: f.problem ? "off" : "" },
        h("small", { textContent: f.name }), h("b", { textContent: f.problem ? "–" : `${f.value}${f.unit ? " " + f.unit : ""}` }),
        ...(f.problem ? [h("small", { textContent: say(f.problem) })] : [])))));
      if (switches.length) parts.push(h("div", { className: "smart-switches" }, ...switches.map(s => h("button", { textContent: s.name,
        onclick: () => s.confirm ? ask(`${s.name}?`, [[t.smartDo, () => this.press(s), "primary"], [t.cancel]]) : this.press(s) }))));
      if (this.note) parts.push(hint(this.note));
    }
    parts.push(h("div", { className: "toolbar wrap" },
      ...(this.editing || !this.items.length ? [
        h("button", { className: "primary", textContent: t.smartAddSwitch, onclick: () => smartForm.open({ kind: "switch" }) }),
        h("button", { className: "primary", textContent: t.smartAddField, onclick: () => smartForm.open({ kind: "field" }) })] : []),
      ...(this.items.length ? [h("button", { className: this.editing ? "on" : "", textContent: this.editing ? t.smartDoneEditing : t.smartEdit,
        onclick: () => { this.editing = !this.editing; this.note = ""; this.draw(); } })] : [])));
    const top = view.scrollTop;
    view.replaceChildren(...parts);
    view.scrollTop = top;
  },
  leave() { this.note = ""; clearInterval(this.timer); },
};

// One switch or field: each line is a button that asks for its value.
const smartForm = {
  title: t.smart,
  entry: null,
  open(entry) {
    this.entry = { method: "POST", body: "", confirm: false, path: "", unit: "", name: "", url: "", ...entry };
    this.title = t.smartKinds[this.entry.kind];
    show(this);
  },
  render() {
    const e = this.entry, note = h("p", { className: "label" });
    const line = (key, label, shown) => h("button", { textContent: `${label}: ${shown === undefined ? e[key] || "–" : shown}`,
      onclick: () => textPrompt.ask({ title: label, label, value: key === "token" ? "" : e[key], origin: this, done: value => { e[key] = value; } }) });
    const flip = (label, on, onclick) => h("button", { className: on ? "on" : "", textContent: label, onclick: () => { onclick(); this.render(); } });
    view.replaceChildren(
      h("p", { className: "explain", textContent: e.kind === "switch" ? t.smartSwitchHint : t.smartFieldHint }),
      h("div", { className: "toolbar wrap" }, line("name", t.smartName), line("url", t.smartAddress),
        ...(e.kind === "switch" ? [
          flip(`${t.smartMethod}: ${e.method}`, false, () => { e.method = e.method === "POST" ? "GET" : "POST"; }),
          ...(e.method === "POST" ? [line("body", t.smartBody)] : []),
          flip(`${t.smartAsk}: ${e.confirm ? t.on : t.off}`, e.confirm, () => { e.confirm = !e.confirm; })]
        : [line("path", t.smartPath), line("unit", t.smartUnit)]),
        line("token", t.smartToken, e.token ? t.isSet : e.has_token ? t.isSet : t.notSet)),
      note,
      h("div", { className: "toolbar wrap" },
        h("button", { className: "primary", textContent: t.saveEntry, onclick: async () => {
          const sent = { ...e };
          if (sent.token === undefined) sent.token = sent.id ? null : "";   // unchanged: the service keeps what it has
          try { await api("/api/smarthome/save", sent); } catch (error) { note.textContent = say(error.message); return; }
          show(smartView);
        } }),
        ...(e.id ? [h("button", { textContent: t.deleteEntry, onclick: () => ask(`${t.deleteEntry}: ${e.name}?`, [[t.deleteEntry, async () => {
          await api("/api/smarthome/remove", { id: e.id });
          show(smartView);
        }, "primary"], [t.cancel]]) })] : [])));
  },
  back() { show(smartView); return true; },
};

/* ---------- gallery ---------- */

let galleryInfo = null;   // folder, timing and number of pictures, as the service reports them
async function loadGallery() {
  try { galleryInfo = await api("/api/gallery"); } catch (e) { galleryInfo = null; }
  return galleryInfo;
}

// One slide show for the gallery tile and the idle screen: two layers, one coming in while the
// other goes. A picture is shown only once it has loaded, so a slow folder never shows half of one.
// Where a picture leaves the screen's edges free, a blurred copy of itself lies behind it.
// A clip takes its turn like a picture: silent, in a loop until the next one comes, however long it is.
const quiet = film => { film.pause(); film.removeAttribute("src"); film.load(); };   // lets go of the decoder
const SLIDE_EFFECTS = ["fade", "slide", "flip", "zoom"];
function slideShow() {
  const layer = () => h("div", {}, h("img", { className: "back", alt: "" }), h("img", { alt: "" }),
    h("video", { muted: true, loop: true, playsInline: true, preload: "auto", hidden: true }));
  const el = h("div", { className: "slides" }, layer(), layer());
  let front = 0, order = [], at = -1, timer = null, running = false, turns = 0, calls = 0, shownAt = 0, dueAt = 0;
  // Where a picture's time is over, whoever shows the slide show may take over instead of the next
  // picture (hold): the idle screen leaves the gallery there, never half a second into a new picture.
  const later = seconds => {
    clearTimeout(timer);
    dueAt = Date.now() + seconds * 1000;
    if (running) timer = setTimeout(() => { if (!show.hold || !show.hold()) go(1); }, seconds * 1000);
  };
  function go(step) {
    if (!galleryInfo || !galleryInfo.count) return;
    if (order.length !== galleryInfo.count) {
      order = Array.from({ length: galleryInfo.count }, (_, i) => i);
      if (galleryInfo.shuffle) {
        for (let i = order.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [order[i], order[j]] = [order[j], order[i]];
        }
      }
      at = -1;
    }
    at = (Math.max(at, 0) + (at < 0 ? 0 : step) + order.length) % order.length;
    const next = el.children[1 - front], [back, still, film] = next.children, call = ++calls;
    const clip = (galleryInfo.clips || []).includes(order[at]);
    const reveal = (picture, shape) => {
      still.hidden = picture !== still;
      film.hidden = picture !== film;
      if (picture === still) quiet(film);
      // "smart" crops a picture to the screen only where that costs less than a seventh of it
      const screen = el.clientWidth / el.clientHeight;
      const little = Math.min(shape, screen) / Math.max(shape, screen) > 0.85;
      const cover = galleryInfo.fit === "fill" || (galleryInfo.fit === "smart" && little);
      picture.getAnimations().forEach(running => running.cancel());
      picture.style.cssText = "";
      picture.style.objectFit = cover ? "cover" : "contain";
      back.hidden = cover;
      // A picture taller than the screen travels from one end to the other while it is shown, so all of
      // it is seen. It gets its full size and is moved, which the graphics chip does without redrawing.
      const height = el.clientWidth / shape, travel = el.clientHeight - height;
      if (cover && picture === still && galleryInfo.pan !== "off" && travel < -2) {
        Object.assign(picture.style, { height: `${height}px`, objectFit: "fill" });
        // evenly and for as long as the picture is seen, both changes included; by default it leaves
        // a tenth at either end unvisited, which is calmer and loses little
        const rest = (1 - (galleryInfo.pan_range || 80) / 100) / 2;
        const ends = [`translateY(${travel * (1 - rest)}px)`, `translateY(${travel * rest}px)`];   // first the lower end, then the upper
        if (galleryInfo.pan === "down") ends.reverse();
        picture.animate({ transform: ends }, { duration: (galleryInfo.seconds + 2.5) * 1000, easing: "linear", fill: "both" });
      }
      // the very first picture fades in whatever is set: there is nothing yet to wipe or turn away
      const effect = !turns ? "fade" : galleryInfo.effect === "mix" ? SLIDE_EFFECTS[turns % SLIDE_EFFECTS.length]
        : SLIDE_EFFECTS.includes(galleryInfo.effect) ? galleryInfo.effect : "fade";
      turns++;
      shownAt = Date.now();
      el.classList.toggle("backwards", step < 0);
      const old = el.children[front];
      old.className = `out by-${effect}`;
      next.className = `in by-${effect}`;
      front = 1 - front;
      // a clip that has left the screen stops playing, unless its layer is in use again by then
      setTimeout(() => { if (calls === call) quiet(old.lastChild); }, 1500);
    };
    still.onload = () => reveal(still, still.naturalWidth / still.naturalHeight);
    film.onloadeddata = () => { film.play().catch(() => {}); reveal(film, film.videoWidth / film.videoHeight); };
    still.onerror = film.onerror = () => later(1);   // unreadable: on to the next one
    // the service scales to the screen, so it needs to know its size
    const url = `/api/gallery/picture/${order[at]}?w=${Math.round(innerWidth * devicePixelRatio)}&h=${Math.round(innerHeight * devicePixelRatio)}`;
    // the backdrop first, so that it is there when the picture appears; without one the edges stay black
    back.onload = back.onerror = () => { if (clip) film.src = `/api/gallery/clip/${order[at]}`; else still.src = url; };
    back.src = `${url}&backdrop=1`;
    later(galleryInfo.seconds);
  }
  const show = {
    el,
    hold: null,
    // how long the picture has been there, and how long until the next one is due
    shownFor: () => shownAt ? Date.now() - shownAt : 0,
    dueIn: () => dueAt - Date.now(),
    // started while it runs, it moves on: its picture was at its end when the slide show was held
    start() { if (running) return go(1); running = true; go(1); },
    // Stopped, both layers go and the next start fades in afresh: otherwise the picture left over from
    // last time flashed up for a moment and was wiped away at once.
    stop() {
      running = false;
      clearTimeout(timer);
      turns = shownAt = 0;
      calls++;
      for (const one of el.children) {
        const [back, still, film] = one.children;
        one.className = "";
        back.onload = back.onerror = still.onload = film.onloadeddata = film.onerror = null;
        quiet(film);
      }
    },
    next: () => go(1), previous: () => go(-1),
  };
  return show;
}

// The tile: nothing but the pictures. Header and bar leave after a moment; a tap in the middle
// brings them back, a tap at the left or right edge turns the page. What is playing keeps playing.
const galleryView = {
  title: t.gallery,
  slides: null,
  hideTimer: null,
  async render() {
    await loadGallery();
    if (current !== this) return;
    if (!galleryInfo || !galleryInfo.count) {
      view.replaceChildren(
        hint(galleryInfo && galleryInfo.folder ? (galleryInfo.missing ? t.folderMissing : t.galleryEmpty) : t.galleryUnset),
        h("div", { className: "toolbar center" },
          h("button", { className: "primary", textContent: t.gallerySetup, onclick: () => show(gallerySettings) })));
      return;
    }
    this.slides = slideShow();
    this.slides.el.onclick = e => {
      const x = e.clientX / innerWidth;
      if (x < 1 / 3) this.slides.previous();
      else if (x > 2 / 3) this.slides.next();
      else if (document.body.classList.contains("immersive")) this.immerse(6000);
      else document.body.classList.add("immersive");
    };
    view.classList.add("flush");
    view.replaceChildren(this.slides.el);
    this.slides.start();
    this.immerse(4000);
  },
  immerse(after) {
    clearTimeout(this.hideTimer);
    document.body.classList.remove("immersive");
    this.hideTimer = setTimeout(() => document.body.classList.add("immersive"), after);
  },
  leave() {
    clearTimeout(this.hideTimer);
    document.body.classList.remove("immersive");
    view.classList.remove("flush");
    if (this.slides) this.slides.stop();
    this.slides = null;
  },
};

const SLIDE_SECONDS = [5, 10, 15, 30, 60, 300];
const gallerySettings = {
  title: t.gallery,
  async render() {
    const g = await loadGallery();
    if (!g) { view.replaceChildren(hint(t.galleryUnset)); return; }
    const set = async (key, value) => { await api("/api/gallery", { key, value }); this.render(); };
    const every = g.seconds < 60 ? `${g.seconds} s` : `${g.seconds / 60} min`;
    view.replaceChildren(
      h("p", { className: "explain", textContent: t.galleryIntro }),
      h("p", { className: "label", textContent: !g.folder ? t.demoPictures
        : g.missing ? `${g.folder} · ${t.folderMissing}` : `${g.folder} · ${g.count} ${t.pictures}` }),
      h("div", { className: "toolbar wrap" },
        h("button", { textContent: t.managePictures, onclick: () => show(galleryManage) }),
        h("button", { className: g.folder ? "" : "primary", textContent: t.chooseFolder, onclick: () => folderPicker.open(g.start, {
          origin: this, pictures: true, pick: path => api("/api/gallery", { key: "folder", value: path }) }) }),
        h("button", { textContent: `${t.slideTime}: ${every}`,
          onclick: () => set("seconds", SLIDE_SECONDS[(SLIDE_SECONDS.indexOf(g.seconds) + 1) % SLIDE_SECONDS.length]) }),
        h("button", { className: g.shuffle ? "on" : "", textContent: `${t.shuffle}: ${g.shuffle ? t.on : t.off}`,
          onclick: () => set("shuffle", !g.shuffle) }),
        h("button", { className: g.subfolders ? "on" : "", textContent: `${t.subfoldersToo}: ${g.subfolders ? t.on : t.off}`,
          onclick: () => set("subfolders", !g.subfolders) }),
        h("button", { textContent: `${t.galleryFit}: ${t.galleryFits[g.fit]}`, onclick: () => {
          const fits = Object.keys(t.galleryFits);
          set("fit", fits[(fits.indexOf(g.fit) + 1) % fits.length]);
        } }),
        h("button", { textContent: `${t.galleryPan}: ${t.galleryPans[g.pan]}`, onclick: () => {
          const pans = Object.keys(t.galleryPans);
          set("pan", pans[(pans.indexOf(g.pan) + 1) % pans.length]);
        } }),
        ...(g.pan === "off" ? [] : [h("button", { textContent: `${t.galleryPanRange}: ${t.galleryPanRanges[g.pan_range]}`, onclick: () => {
          const ranges = Object.keys(t.galleryPanRanges).map(Number);
          set("pan_range", ranges[(ranges.indexOf(g.pan_range) + 1) % ranges.length]);
        } })]),
        h("button", { textContent: `${t.galleryEffect}: ${t.galleryEffects[g.effect]}`, onclick: () => {
          const effects = Object.keys(t.galleryEffects);
          set("effect", effects[(effects.indexOf(g.effect) + 1) % effects.length]);
        } })),
      h("p", { className: "explain", textContent: t.galleryNetwork }));
  },
  back() { show(settings); return true; },
};

// Typing a path on a touch screen is no fun: walk through the folders instead.
const folderPicker = {
  title: t.chooseFolder,
  path: null,
  origin: null,       // the view to return to
  pick: null,         // what to do with the chosen folder
  pictures: false,    // say how many pictures lie in the folder
  open(path, options) { Object.assign(this, { path, pictures: false }, options); show(this); },
  async render() {
    let d;
    try { d = await api(`/api/gallery/folders?path=${encodeURIComponent(this.path)}`); }
    catch (e) { view.replaceChildren(hint(say(e.message))); return; }
    const go = path => { this.path = path; view.scrollTop = 0; this.render(); };
    view.replaceChildren(
      h("p", { className: "label", textContent: d.path }),
      h("div", { className: "toolbar wrap" },
        h("button", { className: "primary", textContent: t.takeFolder + (this.pictures ? ` · ${d.pictures} ${t.picturesHere}` : ""),
          onclick: async () => { await this.pick(d.path); show(this.origin); } }),
        ...(galleryInfo ? galleryInfo.places : []).filter(place => place !== d.path)
          .map(place => h("button", { textContent: place, onclick: () => go(place) }))),
      ...(d.parent ? [stationRow({ title: "‥", info: d.parent, onPlay: () => go(d.parent) })] : []),
      ...d.folders.map(name => stationRow({ title: name, onPlay: () => go(`${d.path.replace(/\/$/, "")}/${name}`) })));
  },
  back() { show(this.origin); return true; },
};

// Explains the two programs that turn the stick's data into sound, and lets each tile pick one.
const receptionView = {
  title: t.sdrReport,
  async render() {
    const info = await api("/api/reception");
    if (current !== this) return;
    const line = textContent => h("p", { className: "explain", style: "overflow-wrap:anywhere", textContent });
    const labels = { ais_gain: "AIS", adsb_gain: "ADS-B", sensors_gain: "433 MHz" };
    const settingsFor = key => [
      line(`${labels[key]} · ${t.gainLabel}`),
      h("div", { className: "toolbar", style: "flex-wrap:wrap" }, ...info.choices.map(value =>
        h("button", { className: info.gains[key] === value ? "on" : "",
          textContent: value === "default" ? t.gainDefault : value + " dB",
          onclick: async () => { await api("/api/settings", { key, value }); this.render(); } })))];
    const top = view.scrollTop;
    view.replaceChildren(
      line(`${info.os} · ${info.arch}`),
      line(info.devices.join(", ") || say("no SDR stick connected")),
      line(`librtlsdr · ${info.version || t.unknownDriver} · ${info.driver || "—"}`),
      ...(info.v4_warning ? [hint(t.oldV4)] : []),
      line(t.gainNext), ...Object.keys(labels).flatMap(settingsFor),
      ...Object.entries(info.tools).map(([name, path]) => line(`${name} · ${path || t.notInstalled}`)));
    view.scrollTop = top;
  },
  back() { show(settings); return true; },
};

const receiverView = {
  title: t.receiverSetting,
  async render() {
    const info = await api("/api/settings");
    const used = [info.fm_backend_used, info.tuner_backend_used];
    const card = (id, name, sub, points) => h("div", { className: used.includes(id) ? "used" : "" },
      h("b", { textContent: name }), h("small", { textContent: sub }),
      h("ul", {}, ...points.map(p => h("li", { className: p[0] === "+" ? "plus" : "minus", textContent: p.slice(1) }))));
    const names = { auto: t.choiceAuto, engine: t.engineName, rtl_fm: t.rtlName };
    const choice = (key, label) => [
      h("p", { className: "label", textContent: `${label} – ${t.runsWith}: ${names[info[key + "_used"]]}` }),
      h("div", { className: "toolbar" }, ...Object.keys(names).map(value => h("button", {
        className: info[key] === value ? "on" : "", textContent: names[value],
        disabled: value !== "auto" && !info.backends[value],
        onclick: async () => { await api("/api/settings", { key, value }); this.render(); },
      })))];
    const percent = x => Math.round(x * 100);
    const top = view.scrollTop;
    view.replaceChildren(
      h("p", { className: "explain", textContent: t.receiverIntro }),
      h("div", { className: "compare" },
        card("engine", t.engineName, t.engineSub, t.enginePoints), card("rtl_fm", t.rtlName, t.rtlSub, t.rtlPoints)),
      ...(info.engine_load == null ? [h("p", { className: "explain", textContent: t.loadNone })] : [
        // how hard the own receiver works this processor, with the limit of "automatic" as a mark
        h("div", { className: "load" },
          h("i", { style: `width: ${Math.min(100, percent(info.engine_load))}%` }),
          h("u", { style: `left: ${percent(info.engine_load_limit)}%` })),
        h("p", { className: "explain", textContent:
          `${t.loadNow.replace("{n}", percent(info.engine_load))} ${t.loadRule.replace("{n}", percent(info.engine_load_limit))}` })]),
      ...choice("fm_backend", t.fm), ...choice("tuner_backend", t.tuner));
    view.scrollTop = top;
  },
  back() { show(settings); return true; },
};

let sleepHold = null, sleepHeld = false;
const endSleepHold = event => { clearTimeout(sleepHold); event.currentTarget.classList.remove("holding"); };

const settings = {
  title: t.settings,
  async render() {
    const [sinks, { location: position, name: place }, receivers] = await Promise.all(
      [api("/api/audio"), api("/api/location"), api("/api/settings")]);
    const SLEEP = [0, 15, 30, 60, 90];
    const left = state.sleep_until ? Math.max(1, Math.round((state.sleep_until - Date.now() / 1000) / 60)) : 0;
    const section = (name, ...buttons) => [h("h2", { className: "section", textContent: name }),
      ...(buttons.length ? [h("div", { className: "toolbar wrap" }, ...buttons)] : [])];
    // a setting of this display that steps through its choices
    const cycle = (label, key, fallback, names, apply) => h("button", {
      textContent: `${label}: ${names[pref(key, fallback)]}`,
      onclick: () => {
        const choices = Object.keys(names);
        setPref(key, choices[(choices.indexOf(pref(key, fallback)) + 1) % choices.length]);
        if (apply) apply();
        this.render();
      },
    });
    const top = view.scrollTop;
    view.replaceChildren(
      ...section(t.sectionPlayback,
        h("button", {
          textContent: `${t.sleepTimer}: ${left ? left + " " + t.minutes : t.off}`,
          title: left ? t.sleepHold : "",
          // held like the stop button, a running timer is off at once instead of after stepping through every choice
          onpointerdown: event => {
            sleepHeld = false;
            if (!left) return;
            const button = event.currentTarget;
            button.classList.add("holding");
            sleepHold = setTimeout(async () => {
              sleepHeld = true;
              await api("/api/sleep", { minutes: 0 }).catch(() => {});
              setTimeout(() => this.render(), 150);
            }, HOLD_TO_STOP);
          },
          onpointerup: endSleepHold, onpointerleave: endSleepHold, onpointercancel: endSleepHold,
          oncontextmenu: event => event.preventDefault(),
          onclick: async () => {
            if (sleepHeld) { sleepHeld = false; return; }   // the tap that ends a hold has done its work already
            const current = SLEEP.findIndex(m => m >= left);
            await api("/api/sleep", { minutes: left ? SLEEP[(current + 1) % SLEEP.length] : SLEEP[1] });
            setTimeout(() => this.render(), 150);
          },
        }),
        // so a forgotten radio does not play for days
        h("button", {
          textContent: `${t.autostopAfter}: ${receivers.autostop_hours ? t.autostopHours(receivers.autostop_hours) : t.never}`,
          onclick: async () => {
            const hours = [0, 2, 4, 8, 12, 24];
            await api("/api/settings", { key: "autostop_hours", value: hours[(hours.indexOf(receivers.autostop_hours) + 1) % hours.length] });
            this.render();
          },
        }),
        h("button", {
          textContent: `${t.autostopAt}: ${receivers.autostop_at == null ? t.never : t.oclock(receivers.autostop_at)}`,
          onclick: async () => {
            const at = [null, 22, 23, 0, 1, 2, 3];
            await api("/api/settings", { key: "autostop_at", value: at[(at.indexOf(receivers.autostop_at) + 1) % at.length] });
            this.render();
          },
        })),
      h("p", { className: "label", textContent: t.output }),
      ...sinks.map(s => stationRow({
        title: s.label, info: t.kinds[s.kind], active: s.active,
        onPlay: async () => { await api("/api/audio", { name: s.name }); this.render(); },
      })),
      h("div", { className: "toolbar wrap" }, ...Object.keys(t.sides).map(side => h("button", {
        textContent: `${t.testTone} ${t.sides[side]}`, onclick: () => api("/api/audio/test", { side }).catch(() => {}) }))),

      ...section(t.sectionDisplay,
        h("button", {
          textContent: `${t.language}: ${t.languages[lang]}`,
          onclick: () => { setPref("lang", lang === "en" ? "de" : "en"); location.hash = "settings"; location.reload(); },
        }),
        cycle(t.theme, "theme", "dark", t.themes, () => { document.documentElement.dataset.theme = pref("theme", "dark"); }),
        cycle(t.bar, "bar", BAR_DEFAULT, t.barSizes, () => { document.body.dataset.bar = pref("bar", BAR_DEFAULT); }),
        cycle(t.tileSize, "tile_size", "medium", t.barSizes, () => { document.body.dataset.tiles = pref("tile_size", "medium"); }),
        cycle(t.tickerSetting, "ticker", "on", { on: t.on, off: t.off }, drawTicker),
        cycle(t.keyboard, "keyboard", "auto", t.keyboardModes),
        cycle(t.recordButton, "record", "off", { off: t.off, on: t.on }, () => applyState(state)),
        h("button", { textContent: t.tiles, onclick: () => show(tilesView) })),

      ...section(t.idle,
        h("button", {
          textContent: `${t.idleAfter}: ${Number(pref("idle", "2")) ? pref("idle", "2") + " " + t.minutes : t.off}`,
          onclick: () => {
            setPref("idle", IDLE_CHOICES[(IDLE_CHOICES.indexOf(Number(pref("idle", "2"))) + 1) % IDLE_CHOICES.length]);
            this.render();
          },
        }),
        h("button", {
          textContent: `${t.idleContent}: ${(state.idle_contents || ["clock"]).map(k => t.idleContents[k]).join(", ")}`,
          onclick: () => show(idleContentsView),
        }),
        cycle(t.nightMode, "night", "dim", t.nightModes, () => { if (!idle.hidden) showIdle(); }),
        cycle(t.nightFrom, "night_from", "23", Object.fromEntries([20, 21, 22, 23, 0, 1].map(h => [h, t.oclock(h)]))),
        cycle(t.nightTo, "night_to", "6", Object.fromEntries([5, 6, 7, 8, 9].map(h => [h, t.oclock(h)]))),
        cycle(t.showSun, "show_sun", "on", { on: t.on, off: t.off }, () => { if (!idle.hidden) drawIdle(); }),
        cycle(t.showMoon, "show_moon", "off", { off: t.off, on: t.on }),
        cycle(t.showSpace, "show_space", "off", { off: t.off, on: t.on })),
      h("p", { className: "label", textContent: t.nightHint }),
      h("p", { className: "label", textContent: t.extrasHint }),

      ...section(t.sectionContent,
        h("button", { textContent: t.gallery, onclick: () => show(gallerySettings) }),
        h("button", { textContent: t.podcastDirectory, onclick: () => show(podcastSettings) }),
        h("button", { textContent: t.media, onclick: () => show(mediaSettings) }),
        h("button", { textContent: t.verse, onclick: () => show(verseSettings) }),
        h("button", { textContent: t.manageFeeds, onclick: () => { feedList.origin = settings; show(feedList); } }),
        h("button", { className: receivers.alerts ? "on" : "", textContent: `${t.weatherAlerts}: ${receivers.alerts ? t.on : t.off}`,
          onclick: async () => { await api("/api/settings", { key: "alerts", value: !receivers.alerts }); this.render(); } }),
        ...(receivers.alerts ? [h("button", { className: receivers.alert_tone ? "on" : "", textContent: `${t.alertTone}: ${receivers.alert_tone ? t.on : t.off}`,
          onclick: async () => { await api("/api/settings", { key: "alert_tone", value: !receivers.alert_tone }); this.render(); } })] : []),
        h("button", {
          textContent: `${t.location}: ${position ? place || t.locationSet : t.locationUnset}`, onclick: () => show(locationPicker),
        })),

      ...section(t.sectionReception,
        h("button", { textContent: t.sdrReport, onclick: () => show(receptionView) }),
        h("button", { textContent: t.receiverSetting, onclick: () => show(receiverView) }),
        h("button", { textContent: t.relevel, onclick: e => { e.target.disabled = true; api("/api/gain/reset", {}); } })),
      h("p", { className: "label", textContent: t.relevelHint }),

      ...section(t.sectionDevice,
        h("button", { textContent: t.device, onclick: () => show(deviceView) }),
        h("button", {
          className: receivers.remote ? "primary" : "",
          textContent: `${t.remote}: ${receivers.remote ? t.remoteOn : t.off}`,
          onclick: async () => { await api("/api/settings", { key: "remote", value: !receivers.remote }); this.render(); },
        })),
      ...(receivers.remote ? [h("p", { className: "label" },
        t.remoteHint, h("br"), h("b", { textContent: receivers.addresses.join("  ·  ") }), h("br"), t.remoteWarning,
        ...(receivers.stream ? [h("br"), h("br"), t.liveStream, h("br"),
          h("b", { textContent: receivers.addresses[receivers.addresses.length - 1] + "/live.mp3" })] : []))] : []),
      h("p", { className: "label meter", textContent: `RadioKiosk ${receivers.version}` }),
    );
    view.scrollTop = top;
  },
};

/* ---------- idle screen ---------- */

const IDLE_CHOICES = [0, 1, 2, 5, 15];   // minutes without a touch; 0 switches it off
const idle = $("idle");
let lastTouch = Date.now(), lastTold = 0;
// The service stops a radio nobody has operated for hours; so it hears of touches, now and then.
function tellActive() {
  if (Date.now() - lastTold < 5 * 60e3) return;
  lastTold = Date.now();
  api("/api/active", {}).catch(() => { lastTold = 0; });
}
let idleWeather = null, idleWeatherAt = 0;

// Some stations carry their slogan in the name. On the idle screen a long name is cut where
// the slogan starts, or after a few words; a short one stays, also with a dash in it.
const NAME_LENGTH = 28;
function shortName(name) {
  name = (name || "").trim();
  if (name.length <= NAME_LENGTH) return name;
  const cut = name.search(/\s+(--|-|–|—|\||::|~)\s+|:\s|\s[([{]|,\s/);
  if (cut >= 4 && cut <= NAME_LENGTH) return name.slice(0, cut);
  return clipped(name);
}
// A text cut after the last word that fits. A song is cut this way only: its dash stands
// between artist and title, and cutting there would leave half of what was asked for.
function clipped(text) {
  text = (text || "").trim();
  if (text.length <= NAME_LENGTH) return text;
  const words = text.slice(0, NAME_LENGTH + 1);
  return words.slice(0, Math.max(words.lastIndexOf(" "), 12)).replace(/[\s\-–—|:,.]+$/, "") + "…";
}
const TITLE_TURN = 8;   // seconds the idle screen shows the station, then the song, in turn

// The colours of the lights behind weather, news and verse: two from the time of day, the third from the weather.
const GLOW_TIMES = { dawn: ["#b8487a", "#d9793b", "#3b5fb8"], day: ["#2f7fd0", "#22a39a", "#d6a23a"],
  evening: ["#d0612f", "#b33a78", "#5a3fb0"], night: ["#243c9a", "#5a2f9a", "#12686e"] };
const GLOW_WEATHER = [[95, "#7a3fd0"], [85, "#9fc4dc"], [80, "#3f58c9"], [71, "#9fc4dc"], [51, "#3f58c9"], [45, "#6f7a86"], [2, "#5c7088"]];   // WMO code and up
function glowColors() {
  const hour = new Date().getHours();
  const colors = [...GLOW_TIMES[hour < 5 ? "night" : hour < 9 ? "dawn" : hour < 17 ? "day" : hour < 21 ? "evening" : "night"]];
  const sky = idleWeather && GLOW_WEATHER.find(([code]) => idleWeather.code >= code);
  if (sky) colors[2] = sky[1];
  return colors;
}

function drawIdle() {
  const now = new Date();
  glowColors().forEach((color, i) => {
    if (idle.style.getPropertyValue(`--glow-${"abc"[i]}`) !== color) idle.style.setProperty(`--glow-${"abc"[i]}`, color);
  });
  $("idle-time").textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  $("idle-date").textContent = now.toLocaleDateString(lang, { weekday: "long", day: "numeric", month: "long" });
  // sunrise and sunset under the clock; without a location there is nothing to show, the settings say why
  const sun = showSun() && sunPlace ? sunTimes(sunPlace, now) : null;
  const sunLine = !sun ? "" : sun.rise ? `${sunIcon(true)}<span>${clockOf(sun.rise)}</span>${sunIcon(false)}<span>${clockOf(sun.set)}</span>`
    : `<span>${sun.up ? t.sunUp : t.sunDown}</span>`;
  if ($("idle-sun").dataset.line !== sunLine) $("idle-sun").innerHTML = $("idle-sun").dataset.line = sunLine;
  idle.classList.toggle("sun", Boolean(sunLine));
  $("idle-extra").textContent = [
    idleWeather ? [idleWeather.place, `${Math.round(idleWeather.temperature)}°`, describe(idleWeather.code)].filter(Boolean).join(" ") : null,
    showMoon() ? moonLine() : null,
    showSpace() && spaceWeather ? spaceLine(spaceWeather) : null,
    unreadAlerts().length ? `⚠ ${clipped(alertHeadline(unreadAlerts()[0]))}` : null,
    state.alarm ? `⏰ ${state.alarm}` : null,
    (state.agenda || []).length ? `▦ ${agendaLine()}` : null,
  ].filter(Boolean).join("  ·  ");
  if (showSpace()) loadSpaceWeather();   // asks the service at most every ten minutes
  const playing = state.source && state.status !== "error";
  // one line for what is playing: the station, and in turn with it the song where the station names one
  const song = playing ? say(state.text) || "" : "";
  const songsTurn = song && Math.floor(Date.now() / 1000 / TITLE_TURN) % 2 === 1;
  $("idle-title").textContent = !playing ? "" : songsTurn ? clipped(song) : shortName(state.title);
  $("idle-text").textContent = "";
  // shift a little every minute so nothing burns into the display
  const minute = now.getMinutes();
  $("idle-box").style.transform = `translate(${(minute % 5 - 2) * 14}px, ${(minute % 3 - 1) * 10}px)`;
  if (Date.now() - idleWeatherAt > 15 * 60e3) {
    idleWeatherAt = Date.now();
    api("/api/weather").then(w => { idleWeather = { ...w.now, place: w.place }; }, () => { idleWeather = null; });   // no location: no weather
  }
  if (Date.now() - sunPlaceAt > 15 * 60e3) {
    sunPlaceAt = Date.now();
    api("/api/location").then(l => { sunPlace = l.location; }, () => { /* keep the one known */ });
  }
}

// The idle screen also dims the display where its brightness can be set; the first touch brings it back.
// The service keeps the brightness to return to. Requests go out one after another, so a touch
// right after the idle screen appeared cannot be overtaken by the dimming it cancels.
let dimmed = false, dimming = Promise.resolve();
function dim(on) {
  if (on && $("alert-full")) return;   // a warning that is up keeps the display bright
  if (on === dimmed) return;
  dimmed = on;
  dimming = dimming.then(() => api("/api/device/dim", { on })).catch(() => { /* no adjustable backlight */ });
}

// With a gallery set up, its pictures run behind the clock and the display stays bright.
const idleSlides = slideShow();
idle.prepend(idleSlides.el);
let idleNewsAt = 0;
async function idleNews() {
  idleNewsAt = Date.now();
  try {
    // Headline, the start of the text and the source of the newest articles: as many as fit
    // above the clock. Whether one more fits is measured, so nothing is ever cut in half.
    // entries without a text of their own (a video, a bare link) say nothing on a screen nobody taps
    const newest = (await api("/api/feeds")).articles.filter(a => a.summary).slice(0, 6), box = $("idle-news");
    box.style.bottom = `${$("idle-box").offsetHeight + 26}px`;   // everything above the clock
    const fill = () => {
      box.replaceChildren();
      for (const a of newest) {
        const entry = h("div", {}, h("b", { textContent: a.title }), h("p", { textContent: a.summary }),
          h("small", { textContent: [a.source, timeOf(a.date)].filter(Boolean).join(" · ") }));
        box.append(entry);
        // one that is too long for the room left makes way for a shorter one further down
        if (box.children.length > 1 && box.scrollHeight > box.clientHeight) entry.remove();
      }
      return box.children.length;
    };
    // Two lines of text each where three articles fit that way; on a small screen one line, so that three still do.
    box.classList.remove("tight");
    if (fill() < 3 && newest.length >= 3) {
      box.classList.add("tight");
      fill();
    }
    box.classList.toggle("few", box.children.length < 3);
    return newest.length > 0;
  } catch (e) { return false; }
}
async function idleSpots() {
  idleNewsAt = Date.now();
  try {
    const { spots } = await api("/api/spots?kind=dx"), box = $("idle-news");
    box.replaceChildren();
    box.classList.remove("tight", "few");
    box.style.bottom = `${$("idle-box").offsetHeight + 26}px`;
    for (const s of spots.slice(0, 12)) {
      const entry = h("div", { className: "spot" }, h("b", { textContent: `${s.dx} · ${s.khz.toFixed(1)} kHz${s.mode ? " · " + s.mode : ""}` }),
        h("small", { textContent: [s.where, s.comment, spotTime(s.time)].filter(Boolean).join(" · ") }));
      box.append(entry);
      if (box.children.length > 1 && box.scrollHeight > box.clientHeight) {
        entry.remove();
        break;
      }
    }
    return spots.length > 0;
  } catch (e) { return $("idle-news").children.length > 0; }   // offline for a moment: keep what is shown
}
// The verse of the day, as large as the room above the clock allows.
async function idleVerse() {
  idleNewsAt = Date.now();
  try {
    const v = await api("/api/verse"), box = $("idle-news");
    box.style.bottom = `${$("idle-box").offsetHeight + 26}px`;
    box.classList.remove("tight", "few");
    box.replaceChildren(h("div", { className: "verse" }, ...v.texts.flatMap(x => [h("p", { textContent: x.text }),
      ...(v.reference ? [h("small", { textContent: x.ref })] : [])])));
    // a short verse stands large, a long one is set smaller until all of it fits
    for (let size = 40; size >= 14; size -= 2) {
      box.style.setProperty("--verse", `${size}px`);
      if (box.scrollHeight <= box.clientHeight) break;
    }
    return true;
  } catch (e) { return $("idle-news").children.length > 0; }
}
// The weather: what it is like now, large, and the days ahead in a row below.
async function idleForecast() {
  idleNewsAt = Date.now();
  try {
    const w = await api("/api/weather"), box = $("idle-news");
    box.style.bottom = `${$("idle-box").offsetHeight + 26}px`;
    box.classList.remove("tight", "few");
    box.replaceChildren(h("div", { className: "forecast" },
      h("div", { className: "now" }, h("strong", { textContent: `${Math.round(w.now.temperature)}°` }),
        h("span", {}, h("b", { textContent: describe(w.now.code) }),
          h("small", { textContent: [w.place, `${t.wind} ${Math.round(w.now.wind)} km/h`].filter(Boolean).join(" · ") }))),
      h("div", { className: "days" }, ...w.days.map((d, i) => h("div", {},
        h("b", { textContent: i ? new Date(d.date).toLocaleDateString(lang, { weekday: "short" }) : t.today }),
        h("span", { textContent: `${Math.round(d.min)}° / ${Math.round(d.max)}°` }),
        h("small", { textContent: describe(d.code) }),
        h("small", { textContent: d.rain === null ? "" : `${t.rain} ${d.rain} %` }))))));
    return true;
  } catch (e) { return $("idle-news").children.length > 0; }   // no location: the plain clock
}
// Reminders that are due, set like the verse: large while short, smaller until all of it fits.
async function idleReminders() {
  idleNewsAt = Date.now();
  const due = state.reminders || [], box = $("idle-news");
  box.style.bottom = `${$("idle-box").offsetHeight + 26}px`;
  box.classList.remove("tight", "few");
  box.replaceChildren(h("div", { className: "verse" }, ...due.flatMap(r => [h("p", { textContent: r.text }),
    h("small", { textContent: `${t.remBanner} · ${reminderWhen(r)}` })])));
  for (let size = 40; size >= 14; size -= 2) {
    box.style.setProperty("--verse", `${size}px`);
    if (box.scrollHeight <= box.clientHeight) break;
  }
  return due.length > 0;
}
// Five kinds, a setting: the classic clock on black with the display dimmed, the gallery
// behind the clock, or the newest article. The last two keep the display bright.
let idleKind = null, idleSince = 0, idleTurn = 0;
const idleFill = { feed: idleNews, spots: idleSpots, verse: idleVerse, weather: idleForecast, reminder: idleReminders };
// Bring one kind onto the idle screen. One that has nothing to show (no feed chosen, no location
// for the weather, no connection) is left out where there are others to show; where it is the
// only one, or none of them has anything, the plain clock takes its place.
// At night the idle screen is the plain clock, dimmed, or the display is switched off: a picture
// frame that runs all day needs far less power while everybody sleeps. A setting of this display.
function nightNow() {
  const from = Number(pref("night_from", "23")), to = Number(pref("night_to", "6")), hour = new Date().getHours();
  if (pref("night", "dim") === "none") return false;
  return from > to ? hour >= from || hour < to : hour >= from && hour < to;
}
let idleNight = false, idleCalls = 0;
const IDLE_FADE = 700, pause = ms => new Promise(done => setTimeout(done, ms));   // the fades of style.css, and a little more
// One kind follows the other softly: what is written fades out, then the new comes in. Between
// pictures and the rest the lights fade in over the picture, or out again to uncover the next one.
// The clock stands in the middle when alone and in the corner beside anything else: on its way
// from one place to the other it is faded out ("moving"), so it never jumps.
async function showIdleKind(kind) {
  const call = ++idleCalls, stale = () => idle.hidden || call !== idleCalls;
  await idleChange(kind, stale, 0);
  if (!stale()) idle.classList.remove("moving");
}
async function idleChange(kind, stale, skipped) {
  const cornered = () => idle.classList.contains("pictures") || idle.classList.contains("news");
  // back to the clock alone: what was there fades out first, the pictures stop once they are gone
  const plain = async () => {
    idle.classList.remove("pictures", "news", "told");
    await pause(IDLE_FADE);
    if (!stale() && !idle.classList.contains("pictures")) idleSlides.stop();
  };
  idleKind = kind;
  idleSince = Date.now();
  drawIdle();
  idleNight = nightNow();
  const night = idleNight && kind !== "reminder" ? pref("night", "dim") : "none";
  const alone = kind === "clock" || night === "off" || night === "dim";
  const told = idle.classList.contains("told"), moves = cornered() === alone && !idle.classList.contains("moving");
  idle.classList.remove("told");
  if (moves) idle.classList.add("moving");
  if (told || moves) {
    await pause(IDLE_FADE);
    if (stale()) return;
  }
  if (night === "off" || night === "dim") {   // nothing but the clock, dimmed, or no light at all
    idle.classList.toggle("blank", night === "off");
    dim(night === "off" ? "off" : true);
    return plain();
  }
  const lit = () => dim(night === "same");     // pictures and news keep the display bright by day, not at night
  idle.classList.remove("blank");
  if (kind === "gallery") {
    // What is known of the gallery decides the layout at once: waiting for the service first showed
    // the plain clock in the middle for a moment, which then jumped into the corner.
    const known = galleryInfo && galleryInfo.count;
    if (known) idle.classList.add("pictures");
    await loadGallery();
    if (stale()) return;
    if (galleryInfo && galleryInfo.count) {
      idle.classList.add("pictures");
      idle.classList.remove("news");
      idleSlides.start();
      lit();
      return;
    }
    if (known) idle.classList.remove("pictures");
  } else if (idleFill[kind]) {
    const over = idle.classList.contains("pictures");   // the picture stays until the lights have covered it
    if (!over) idle.classList.add("news");   // shown first: fitting the entries needs their real sizes
    $("idle-news").replaceChildren();
    const found = await idleFill[kind]();
    if (stale()) return;
    if (found) {
      idle.classList.add("news", "told");
      idle.classList.remove("moving");
      lit();
      if (over) {
        await pause(IDLE_FADE + 300);
        if (stale()) return;
        idle.classList.remove("pictures");
      }
      idleSlides.stop();
      return;
    }
    if (!over) idle.classList.remove("news");
  }
  const kinds = state.idle_contents || ["clock"];
  if (kind !== "clock" && kind !== "reminder" && kinds.includes(kind) && skipped < kinds.length - 1) {
    idleTurn = (kinds.indexOf(kind) + 1) % kinds.length;
    return idleChange(kinds[idleTurn], stale, skipped + 1);
  }
  if (cornered() && !idle.classList.contains("moving")) {   // a kind with nothing to show after all
    idle.classList.add("moving");
    await pause(IDLE_FADE);
    if (stale()) return;
  }
  dim(true);
  return plain();
}
function nextIdleKind() {
  const kinds = state.idle_contents || ["clock"];
  idleTurn = (idleTurn + 1) % kinds.length;
  showIdleKind(kinds[idleTurn]);
}
const idleTimeUp = () => (state.idle_contents || []).length > 1 && !idleNight && Date.now() - idleSince > idleMinutes(idleKind) * 60e3;
// The gallery is left where a picture ends, even if that is some seconds after its time: left by
// the clock alone, a picture that had just come was seen for half a second before the next kind.
idleSlides.hold = () => {
  if (idle.hidden || idleKind !== "gallery" || !idleTimeUp()) return false;
  nextIdleKind();
  return true;
};
function showIdle() {
  // appearing, the clock fades in where it belongs instead of starting in the middle
  if (idle.hidden) idle.classList.add("moving");
  idle.hidden = false;
  const kinds = state.idle_contents || ["clock"];
  idleTurn %= kinds.length;
  // a reminder that is due stays on the idle screen until it is acknowledged
  const shown = showIdleKind((state.reminders || []).length ? "reminder" : kinds[idleTurn]);
  shown.then(alertDue);
  return shown;
}
function hideIdle() {
  idle.hidden = true;
  idleCalls++;
  idle.classList.remove("pictures", "news", "told", "blank", "moving");
  idleSlides.stop();
}

/* ---------- official warnings ---------- */

// A warning is shown until somebody has read it, on this display: as a line below the header and
// on the idle screen, and one of the two highest levels once over the whole idle screen. Read, it
// keeps quiet until it ends; the weather tile lists everything in force all the same. A warning
// that is changed, made more severe or longer, counts as a new one.
const alertKey = a => [a.severity, a.from, a.until, a.headline_de || a.event_de].join("|");
const alertHeadline = a => a[`headline_${lang}`] || a.headline_de || a[`event_${lang}`] || a.event_de;
const alertsNow = () => (state.alerts || []).filter(a => !a.until || a.until * 1000 > Date.now());
function alertsRead() {
  try { return JSON.parse(pref("alerts_read", "[]")); } catch (e) { return []; }
}
function unreadAlerts() {
  const read = alertsRead();
  return alertsNow().filter(a => !read.includes(alertKey(a)));
}
function markRead(alerts) {
  const inForce = alertsNow().map(alertKey);   // what has ended need not be remembered
  setPref("alerts_read", JSON.stringify([...new Set([...alertsRead(), ...alerts.map(alertKey)])].filter(key => inForce.includes(key))));
  applyState(state);
  if (!idle.hidden) drawIdle();
}
function showAlert(alert) {
  if ($("alert-full")) return;
  const moment = unix => new Date(unix * 1000).toLocaleString(lang, { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const read = h("button", { className: "primary", textContent: t.alertRead, disabled: true, onclick: () => {
    box.remove();
    markRead([alert]);
    if (!idle.hidden) showIdle();   // back to how the idle screen keeps the display, or on to the next warning
  } });
  const box = h("div", { id: "alert-full", className: alert.severity }, h("div", {},
    h("p", { className: "level", textContent: [t.alertLevels[alert.severity], alert.until ? `${t.until} ${moment(alert.until)}` : null].filter(Boolean).join(" · ") }),
    h("h2", { textContent: alertHeadline(alert) }),
    h("p", { textContent: alert[`description_${lang}`] || alert.description_de }),
    h("p", { className: "advice", textContent: alert[`instruction_${lang}`] || alert.instruction_de }),
    read));
  document.body.append(box);
  setTimeout(() => { read.disabled = false; }, 700);   // the tap that brought it up must not also close it
}
// On the idle screen a warning of the two highest levels comes up by itself, once. While the night
// keeps the display dark, only the highest does: a thunderstorm warning should not light a bedroom.
function alertDue() {
  if (idle.hidden || $("alert-full")) return;
  const dark = nightNow() && ["dim", "off"].includes(pref("night", "dim"));
  const due = unreadAlerts().find(a => a.severity === "extreme" || (a.severity === "severe" && !dark));
  if (!due) return;
  dim(false);
  showAlert(due);
}

// The first touch on the idle screen only wakes the display. The screen stays up until that
// tap is over; hidden at once, the tap would land on whatever tile lies beneath the finger.
let waking = false;
addEventListener("pointerdown", e => {
  lastTouch = Date.now();
  tellActive();
  const on = name => e.target.closest && e.target.closest(name);
  if (on("#alert-full")) { waking = false; return; }   // a warning over the idle screen takes its own taps
  if (!idle.hidden && on("#idle-extra") && unreadAlerts().length) {   // the line of a warning opens the warning
    waking = false;
    dim(false);
    showAlert(unreadAlerts()[0]);
    return;
  }
  waking = !idle.hidden;
  if (waking) dim(false);
}, true);
for (const event of ["pointerup", "pointercancel"]) {
  addEventListener(event, () => { if (waking) setTimeout(() => { hideIdle(); waking = false; }, 350); }, true);
}
addEventListener("click", e => {   // the tap that woke the display ends here
  if (!waking) return;
  e.stopPropagation();
  hideIdle();
  waking = false;
}, true);
addEventListener("keydown", () => {
  lastTouch = Date.now();
  if (!idle.hidden) dim(false);
  hideIdle();
}, true);
setInterval(() => {
  const minutes = Number(pref("idle", "2"));
  // a map is there to be looked at, and so is the gallery
  const watching = [adsb, ships, aprsView, satellitesView, locationPicker, news, article, sensors, qsoLog, qsoForm, surveyView, spotsView].includes(current)
    || (current === galleryView && galleryView.slides);
  if (idle.hidden && minutes && !watching && Date.now() - lastTouch > minutes * 60e3) showIdle();
  else if (!idle.hidden) {
    drawIdle();
    // stays the newest article, the newest spots
    const kinds = state.idle_contents || ["clock"];
    if (nightNow() !== idleNight) showIdle();   // night begins or ends
    else if (idleNight || idleKind === "reminder") { /* stays: no turns at night, and a reminder until acknowledged */ }
    else if (idleTimeUp()) {   // on to the next kind
      // the gallery goes where its picture ends (hold above); only a picture that stays much longer is cut short, once it has been seen
      const waits = idleKind === "gallery" && idle.classList.contains("pictures") && !(idleSlides.dueIn() > 30e3 && idleSlides.shownFor() > 5e3);
      if (!waits) nextIdleKind();
    } else if (idle.classList.contains("news") && Date.now() - idleNewsAt > 60e3 && idleFill[idleKind]) idleFill[idleKind]();
  }
}, 1000);

/* ---------- shared chrome ---------- */

const tick = () => {
  const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const left = state.sleep_until ? Math.max(1, Math.round((state.sleep_until - Date.now() / 1000) / 60)) : 0;
  const timer = state.timer && state.timer.until ? `⏱ ${clockTime(state.timer.until - Date.now() / 1000)}` : null;
  $("clock-extra").textContent = [timer, state.alarm ? `⏰ ${state.alarm}` : null, left ? `☾ ${left} ${t.minutes}` : null]
    .filter(Boolean).join(" · ");
  $("clock-time").textContent = time;
  $("clock-date").textContent = new Date().toLocaleDateString(lang, { weekday: "short", day: "numeric", month: "short" });
  drawTicker();
};

// Between title and clock there is room for one line: the newest headline of the news reader, the
// weather, or both in turn. It keeps itself up to date and leads to its tile when tapped.
const TICKER_TURN = 20;   // seconds one of the two stays
let tickerNews = null, tickerWeather = null, tickerAt = 0;
function loadTicker() {
  tickerAt = Date.now();
  api("/api/feeds").then(d => { tickerNews = d.feeds.length ? d.articles[0] || null : null; drawTicker(); }, () => {});
  api("/api/weather").then(w => { tickerWeather = { ...w.now, place: w.place }; drawTicker(); }, () => { tickerWeather = null; });
}
function drawTicker() {
  if (pref("ticker", "on") !== "on") { $("ticker").hidden = true; return; }
  if (Date.now() - tickerAt > 10 * 60e3) loadTicker();
  const lines = [
    tickerNews ? [tickerNews.title, news] : null,
    tickerWeather ? [[tickerWeather.place, `${Math.round(tickerWeather.temperature)}°`, describe(tickerWeather.code)].filter(Boolean).join(" "), weather] : null,
  ].filter(Boolean);
  $("ticker").hidden = !lines.length;
  if (!lines.length) return;
  const [text, target] = lines[Math.floor(Date.now() / 1000 / TICKER_TURN) % lines.length];
  $("ticker").onclick = () => show(target);
  const shown = $("ticker").querySelector("span:not(.out)");
  if (shown && shown.textContent === text) return;
  if (shown) {
    shown.className = "out";
    shown.onanimationend = () => shown.remove();
    setTimeout(() => shown.remove(), 1000);   // where animations are switched off nothing ever ends
  }
  $("ticker").append(h("span", { className: shown ? "in" : "", textContent: text }));
}

function applyState(next) {
  const rang = state.timer && state.timer.ringing;
  const known = state.reminders && new Set(state.reminders.map(r => r.id));   // undefined before the first state
  state = next;
  const due = state.reminders || [];
  if (known && due.some(r => !known.has(r.id))) {   // a reminder came up: wake the display and show it
    dim(false);
    hideIdle();
    if (current !== remindersView) show(remindersView);
  } else if (!idle.hidden && (idleKind === "reminder") !== (due.length > 0)) showIdle();   // answered elsewhere, or due while idle
  $("remind").hidden = !due.length;
  $("remind").textContent = due.length ? `${t.remBanner}: ${due[0].text}` + (due.length > 1 ? ` · ${t.remMore(due.length - 1)}` : "") : "";
  $("remind").onclick = () => show(remindersView);
  if (state.timer && state.timer.ringing && !rang) {   // the timer is up: wake the display and say so
    dim(false);
    hideIdle();
    timerView.tab = "timer";
    if (current !== timerView) show(timerView);
  }
  if (ownVersion) $("version").textContent = versionLine();
  const failed = state.status === "error";
  $("now").classList.toggle("error", failed);
  $("now-title").textContent = state.title || "";
  $("now-text").textContent = failed ? say(state.error) : state.status === "loading" ? t.loading
    : state.status === "paused" ? [t.paused, say(state.text)].filter(Boolean).join(" · ") : say(state.text) || "";
  $("vol").textContent = state.volume ?? "";
  $("vol").classList.toggle("off", !!state.muted);
  $("mute").classList.toggle("on", !!state.muted);
  $("stop").disabled = !state.source;
  $("stop").classList.toggle("pauses", canPause() && state.status === "playing");
  $("stop").classList.toggle("goes", canPause() && state.status === "paused");
  $("rec").hidden = pref("record", "off") !== "on" && !state.recording;   // a running recording can always be stopped
  $("rec").disabled = !state.recording && !(["webradio", "dab", "fm", "tuner", "podcast", "music"].includes(state.source) && state.status === "playing");
  $("rec").classList.toggle("on", !!state.recording);
  if (state.recording && !failed) $("now-text").textContent = `● ${t.recordingTo}`;
  // the computer's own warnings, and the official ones for this place that nobody has marked as read yet
  const alerts = unreadAlerts();
  const lines = [...state.warnings.map(w => t.warn[w] || w), ...alerts.map(alertHeadline)];
  $("warn").hidden = !lines.length;
  $("warn").replaceChildren(h("span", { textContent: lines.join(" · ") }),
    ...(alerts.length ? [h("button", { textContent: t.alertRead, onclick: e => { e.stopPropagation(); markRead(alerts); } })] : []));
  $("warn").classList.toggle("alert", alerts.some(a => ["severe", "extreme"].includes(a.severity)));
  $("warn").onclick = alerts.length ? () => show(weather) : null;
  alertDue();
  tick();
  if (current && current.onState) current.onState();
}

// deep links such as #fm or #tuner/2m open a view directly
async function openLink() {
  const [name, band] = location.hash.slice(1).split("/");
  if (name === "idle") showIdle();
  const target = { webradio, dab, fm, tuner, adsb, weather, bluetooth, alarm, settings, favorites: favoritesView, device: deviceView,
    wifi: wifiView, receiver: receiverView, gallerymanage: galleryManage, notes: notesView, reminders: remindersView, clock: clockView,
    gallery: galleryView, gallerysettings: gallerySettings, calendar: agendaView, calendars: agendaCalendars, smarthome: smartView, media: mediaView, mediasettings: mediaSettings, podcasts, news, sensors, ais: ships, timer: timerView,
    podcastsettings: podcastSettings, tiles: tilesView, feeds: feedList, propagation: propagationView, qso: qsoLog,
    survey: surveyView, spots: spotsView, verse: verseSettings, music: musicView, audiobooks: audiobooksView, satellites: satellitesView,
    aprs: aprsView }[name] || home;
  if (target === webradio && band === "search") Object.assign(webradio, { tab: "search", typing: true });
  show(target);
  if (target === tuner && band) {
    const bands = await api("/api/tuner/bands");
    const match = bands.find(b => b.id === band);
    if (match) tuner.open(match);
  }
}

document.documentElement.dataset.theme = pref("theme", "dark");
document.body.dataset.bar = pref("bar", BAR_DEFAULT);
document.body.dataset.tiles = pref("tile_size", "medium");
let loadedVersion = null, ownVersion = "";
const versionLine = () => `${t.version} ${ownVersion}` + (state.update ? ` · ${state.update} ${t.available}` : "");
function connect() {
  const ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws`);
  ws.binaryType = "arraybuffer";
  ws.onmessage = e => {
    if (typeof e.data !== "string") {
      if (current && current.onSpectrum) current.onSpectrum(parseSpectrum(e.data));
      return;
    }
    const first = current === null;
    applyState({ warnings: [], ...JSON.parse(e.data) });
    if (first) api("/api/favorites").then(list => { favorites = list; openLink(); });
  };
  // after an update the service comes back with new files: load them
  ws.onopen = async () => {
    const { version, build, tone, tones } = await api("/api/settings");
    toneNow = tone;
    toneAll = tones || [];
    // a page that starts afresh knows nothing of a display switched off or dimmed before: set it right
    dimming = dimming.then(() => api("/api/device/dim", { on: dimmed })).catch(() => {});
    if (loadedVersion && build !== loadedVersion) location.reload();
    loadedVersion = build;
    ownVersion = version;
    $("version").textContent = versionLine();
    $("version").hidden = current !== home;
  };
  ws.onclose = () => setTimeout(connect, 1500);
}

$("back").onclick = () => { if (!(current.back && current.back())) show(home); };
// Podcasts, music and online media go on from where they were, so their button pauses; radio stops.
const canPause = () => ["podcast", "music", "media"].includes(state.source) && ["playing", "paused"].includes(state.status);
// Held for a moment, the same button stops them for good; the square that forms around it shows how long.
const HOLD_TO_STOP = 900;
let holdTimer = null, heldToStop = false;
const endHold = () => { clearTimeout(holdTimer); holdTimer = null; $("stop").classList.remove("holding"); };
$("stop").onpointerdown = () => {
  heldToStop = false;
  if (!canPause()) return;
  $("stop").classList.add("holding");
  holdTimer = setTimeout(() => { endHold(); heldToStop = true; api("/api/stop", {}).catch(() => {}); }, HOLD_TO_STOP);
};
for (const event of ["pointerup", "pointerleave", "pointercancel"]) $("stop").addEventListener(event, endHold);
$("stop").oncontextmenu = event => event.preventDefault();   // a long touch would open the browser's menu
$("stop").onclick = () => {
  if (heldToStop) { heldToStop = false; return; }   // the tap that ends a hold has done its work already
  if (canPause()) api("/api/pause", { on: state.status === "playing" }).catch(() => {});
  else api("/api/stop", {});
};
$("rec").onclick = () => api("/api/record", { on: !state.recording }).catch(() => {});
$("mute").onclick = () => api("/api/mute", { on: !state.muted }).catch(() => {});
$("vol-down").onclick = () => api("/api/volume", { value: (state.volume ?? 50) - 5 });
$("vol-up").onclick = () => api("/api/volume", { value: (state.volume ?? 50) + 5 });

tick();
setInterval(tick, 10000);
loadGallery();   // known before the idle screen first needs it
connect();
