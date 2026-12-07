"use strict";

(() => {
  const mapElement = document.querySelector("#municipality-map");
  const statusElement = document.querySelector("#map-status");
  const attributionElement = document.querySelector("#map-attribution");
  const infoEyebrow = document.querySelector(".municipality-info__eyebrow");
  const infoTitle = document.querySelector(".municipality-info__title");
  const infoDescription = document.querySelector(".municipality-info__description");
  const listButtons = Array.from(document.querySelectorAll("[data-municipality]"));

  if (!mapElement || !statusElement || !attributionElement || !infoEyebrow || !infoTitle || !infoDescription || listButtons.length === 0) {
    return;
  }

  const municipalities = [
    {
      id: "ares",
      number: "01",
      name: "Arez",
      coordinates: { lat: -6.1969216, lng: -35.1642968 },
      description: "Arez combina referências históricas e paisagens de rio e manguezal no litoral sul potiguar."
    },
    {
      id: "goianinha",
      number: "02",
      name: "Goianinha",
      coordinates: { lat: -6.2663538, lng: -35.2092447 },
      description: "Goianinha conecta o interior potiguar aos destinos do litoral sul."
    },
    {
      id: "tibau-do-sul",
      number: "03",
      name: "Tibau do Sul (Praia de Pipa)",
      coordinates: { lat: -6.2250436, lng: -35.0639807 },
      description: "Praia de Pipa, em Tibau do Sul, reúne falésias, enseadas e trechos de Mata Atlântica."
    },
    {
      id: "canguaretama",
      number: "04",
      name: "Canguaretama",
      coordinates: { lat: -6.3751942, lng: -35.137463 },
      description: "Rios, manguezais e comunidades costeiras compõem a paisagem de Canguaretama."
    },
    {
      id: "baia-formosa",
      number: "05",
      name: "Baía Formosa",
      coordinates: { lat: -6.3691885, lng: -35.0063741 },
      description: "Praias, falésias e trechos de Mata Atlântica acompanham a costa."
    }
  ];

  const municipalityById = new Map(municipalities.map((municipality) => [municipality.id, municipality]));
  const leafletMarkers = new Map();
  const googleMarkers = new Map();
  let leafletMap = null;
  let googleMap = null;
  let googleInfoWindow = null;
  let selectedMunicipalityId = null;

  const setStatus = (message, state) => {
    statusElement.textContent = message;
    statusElement.dataset.state = state;
  };

  const setInfo = (municipality) => {
    infoTitle.textContent = municipality.name;
    infoDescription.textContent = municipality.description;
    infoEyebrow.textContent = `Município ${municipality.number} / Litoral Sul`;
  };

  const createPopupContent = (municipality) => {
    const content = document.createElement("div");
    const title = document.createElement("strong");
    const description = document.createElement("p");

    title.textContent = municipality.name;
    description.textContent = municipality.description;
    content.className = "map-popup";
    content.append(title, description);
    return content;
  };

  const createGoogleMarkerIcon = (selected) => ({
    path: window.google.maps.SymbolPath.CIRCLE,
    scale: selected ? 11 : 8,
    fillColor: selected ? "#c9dc35" : "#16834a",
    fillOpacity: 1,
    strokeColor: "#ffffff",
    strokeWeight: 2
  });

  const createLeafletMarkerIcon = (municipality, selected) => window.L.divIcon({
    className: `conextur-map-marker${selected ? " is-selected" : ""}`,
    html: `<span aria-hidden="true">${municipality.number}</span>`,
    iconSize: [36, 42],
    iconAnchor: [18, 38],
    popupAnchor: [0, -36]
  });

  const selectMunicipality = (municipalityId) => {
    const municipality = municipalityById.get(municipalityId);
    if (!municipality) {
      return;
    }

    selectedMunicipalityId = municipalityId;
    setInfo(municipality);

    listButtons.forEach((button) => {
      const isSelected = button.dataset.municipality === municipalityId;
      button.setAttribute("aria-pressed", String(isSelected));
      button.classList.toggle("is-selected", isSelected);
    });

    leafletMarkers.forEach((marker, id) => {
      const currentMunicipality = municipalityById.get(id);
      const isSelected = id === municipalityId;
      marker.setIcon(createLeafletMarkerIcon(currentMunicipality, isSelected));
      if (isSelected) {
        marker.openPopup();
      }
    });

    if (leafletMap) {
      leafletMap.flyTo([municipality.coordinates.lat, municipality.coordinates.lng], Math.max(leafletMap.getZoom(), 12));
    }

    googleMarkers.forEach((marker, id) => {
      const currentMunicipality = municipalityById.get(id);
      const isSelected = id === municipalityId;
      marker.setIcon(createGoogleMarkerIcon(isSelected));
      if (isSelected && googleMap && googleInfoWindow) {
        googleMap.panTo(currentMunicipality.coordinates);
        googleMap.setZoom(Math.max(googleMap.getZoom() || 0, 12));
        googleInfoWindow.setContent(createPopupContent(currentMunicipality));
        googleInfoWindow.open({ map: googleMap, anchor: marker });
      }
    });
  };

  const loadLeaflet = () => {
    if (window.L) {
      return Promise.resolve(window.L);
    }

    const cssUrl = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    const scriptUrl = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    const existingStylesheet = document.querySelector(`link[href="${cssUrl}"]`);

    if (!existingStylesheet) {
      const stylesheet = document.createElement("link");
      stylesheet.rel = "stylesheet";
      stylesheet.href = cssUrl;
      stylesheet.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
      stylesheet.crossOrigin = "anonymous";
      document.head.append(stylesheet);
    }

    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = scriptUrl;
      script.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
      script.crossOrigin = "anonymous";
      script.onload = () => {
        if (window.L) {
          resolve(window.L);
        } else {
          reject(new Error("A biblioteca Leaflet carregou sem inicializar."));
        }
      };
      script.onerror = () => reject(new Error("Não foi possível carregar a biblioteca Leaflet."));
      document.head.append(script);
    });
  };

  const loadGoogleMaps = (apiKey) => {
    if (window.google && window.google.maps) {
      return Promise.resolve(window.google.maps);
    }

    return new Promise((resolve, reject) => {
      const callbackName = "__conexturGoogleMapsReady";
      const script = document.createElement("script");
      const previousAuthFailure = window.gm_authFailure;
      let timeout;
      let handleAuthFailure;
      const cleanup = () => {
        if (timeout) {
          window.clearTimeout(timeout);
        }
        delete window[callbackName];
        if (window.gm_authFailure === handleAuthFailure) {
          if (previousAuthFailure) {
            window.gm_authFailure = previousAuthFailure;
          } else {
            delete window.gm_authFailure;
          }
        }
      };

      handleAuthFailure = () => {
        cleanup();
        reject(new Error("A chave ou a autorização do Google Maps não é válida."));
      };
      timeout = window.setTimeout(() => {
        cleanup();
        reject(new Error("O Google Maps demorou para responder."));
      }, 15000);
      window.gm_authFailure = handleAuthFailure;

      window[callbackName] = () => {
        cleanup();
        if (window.google && window.google.maps) {
          resolve(window.google.maps);
        } else {
          reject(new Error("A API do Google Maps não ficou disponível."));
        }
      };

      script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&callback=${callbackName}&loading=async`;
      script.async = true;
      script.onerror = () => {
        cleanup();
        reject(new Error("Não foi possível carregar a API do Google Maps."));
      };
      document.head.append(script);
    });
  };

  const initializeLeafletMap = async (notice, state) => {
    const leaflet = await loadLeaflet();
    const locations = municipalities.map((municipality) => [
      municipality.coordinates.lat,
      municipality.coordinates.lng
    ]);

    mapElement.replaceChildren();
    leafletMap = leaflet.map(mapElement, {
      scrollWheelZoom: false,
      zoomControl: true
    });

    leafletMap.attributionControl.setPrefix("");
    leaflet.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19
    }).addTo(leafletMap);

    municipalities.forEach((municipality) => {
      const marker = leaflet.marker(
        [municipality.coordinates.lat, municipality.coordinates.lng],
        {
          alt: municipality.name,
          icon: createLeafletMarkerIcon(municipality, false),
          title: municipality.name
        }
      ).addTo(leafletMap);

      marker.bindPopup(createPopupContent(municipality));
      marker.on("click", () => selectMunicipality(municipality.id));
      leafletMarkers.set(municipality.id, marker);
    });

    leafletMap.fitBounds(locations, { padding: [48, 48], maxZoom: 11 });
    const attributionLink = document.createElement("a");
    attributionLink.href = "https://www.openstreetmap.org/copyright";
    attributionLink.target = "_blank";
    attributionLink.rel = "noopener noreferrer";
    attributionLink.textContent = "OpenStreetMap contributors";
    attributionElement.replaceChildren(document.createTextNode("© "), attributionLink);
    setStatus(notice, state);

    if (selectedMunicipalityId) {
      selectMunicipality(selectedMunicipalityId);
    }
  };

  const initializeGoogleMap = (maps) => {
    const bounds = new maps.LatLngBounds();
    googleMap = new maps.Map(mapElement, {
      center: municipalities[0].coordinates,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: true,
      zoom: 9
    });
    googleInfoWindow = new maps.InfoWindow();

    municipalities.forEach((municipality) => {
      const marker = new maps.Marker({
        map: googleMap,
        position: municipality.coordinates,
        title: municipality.name,
        label: {
          text: municipality.number,
          color: "#ffffff",
          fontSize: "10px",
          fontWeight: "700"
        },
        icon: createGoogleMarkerIcon(false)
      });

      marker.addListener("click", () => selectMunicipality(municipality.id));
      googleMarkers.set(municipality.id, marker);
      bounds.extend(municipality.coordinates);
    });

    googleMap.fitBounds(bounds, 48);
    attributionElement.textContent = "Mapa fornecido pelo Google Maps.";
    setStatus("Mapa interativo carregado com Google Maps.", "ready");

    if (selectedMunicipalityId) {
      selectMunicipality(selectedMunicipalityId);
    }
  };

  listButtons.forEach((button) => {
    button.addEventListener("click", () => selectMunicipality(button.dataset.municipality));
  });

  const configuredApiKey = window.CONEXTUR_MAP_CONFIG?.googleMapsApiKey?.trim();

  if (!configuredApiKey) {
    initializeLeafletMap(
      "A chave do Google Maps não está configurada; exibindo OpenStreetMap.",
      "notice"
    ).catch((error) => {
      console.error("Falha ao carregar o mapa OpenStreetMap.", error);
      mapElement.classList.add("municipality-map--unavailable");
      setStatus("O mapa não pôde ser carregado. A lista de municípios continua disponível.", "error");
    });
    return;
  }

  setStatus("Carregando o Google Maps…", "loading");
  loadGoogleMaps(configuredApiKey)
    .then(initializeGoogleMap)
    .catch((error) => {
      console.error("Falha ao carregar o Google Maps. Usando OpenStreetMap como alternativa.", error);
      return initializeLeafletMap(
        "Não foi possível carregar o Google Maps; exibindo OpenStreetMap.",
        "warning"
      );
    })
    .catch((error) => {
      console.error("Falha ao carregar o mapa alternativo.", error);
      mapElement.classList.add("municipality-map--unavailable");
      setStatus("O mapa não pôde ser carregado. A lista de municípios continua disponível.", "error");
    });
})();
