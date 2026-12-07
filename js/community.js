"use strict";

(() => {
  const profiles = [
    {
      nome: "Rosa",
      empreendimento: "Artes da Rosa",
      categoria: "Artesanato",
      municipio: "Canguaretama - RN",
      localExposicao: "Mirante Seu Birino, Feirinha do Lampião (Barra do Cunhaú) e Shopping Center Cunhaú.",
      especialidades: ["Crochê", "Bordado", "Ponto cruz", "Vagonite", "Vagonite riscado", "Ponto cruz duplo", "Feltro"],
      bio: "Quatro décadas de experiência no artesanato, produzindo peças com amor e criatividade. Expõe no Mirante Seu Birino, Feirinha do Lampião (Barra do Cunhaú) e Shopping Center Cunhaú.",
      whatsapp: ["(84) 99120-5271"],
      instagram: "@artesdarosa1",
      foto: "assets/artistas/artist-1.jpeg"
    },
    {
      nome: "Diana Lídia",
      empreendimento: "Mania de Arte",
      categoria: "Artesanato",
      municipio: "Canguaretama - RN",
      localExposicao: "",
      especialidades: ["Pintura", "Macramê", "Metal com pedras", "Madeira", "Coco", "Ímãs", "Chaveiros", "Acessórios", "Camisas", "Ecobags"],
      bio: "Trabalha há 26 anos ao lado do marido produzindo peças de várias tipologias e materiais com criatividade e identidade potiguar.",
      whatsapp: ["(84) 99170-4245", "(84) 99422-8697"],
      instagram: "@maniade_art",
      foto: "assets/artistas/artist-2.jpeg"
    },
    {
      nome: "Isabel",
      empreendimento: "Artes da Bel",
      categoria: "Artesanato",
      municipio: "Canguaretama - RN",
      localExposicao: "Feira livre de Canguaretama.",
      especialidades: ["Crochê", "Amigurumi"],
      bio: "Artesã de Canguaretama, trabalha com crochê e há 3 anos se dedica ao amigurumi, transformando cada peça em um novo aprendizado. Expõe na feira livre da cidade.",
      whatsapp: ["(84) 99199-4653"],
      instagram: "@isabelcriscileido.18",
      foto: "assets/artistas/artist-3.jpeg"
    },
    {
      nome: "Rosileide",
      empreendimento: "Brincos Artesanais",
      categoria: "Artesanato",
      municipio: "Goianinha - RN (Sítio Catu)",
      localExposicao: "",
      especialidades: ["Brincos artesanais", "Penas", "Sementes", "Macramê"],
      bio: "Artesã há cerca de 10 anos, confecciona manualmente brincos artesanais com elementos naturais como penas, sementes e linha de macramê, valorizando originalidade e cuidado em cada detalhe.",
      whatsapp: ["(84) 99200-0984"],
      instagram: null,
      foto: "assets/artistas/artist-4.jpeg"
    },
    {
      nome: "Natália",
      empreendimento: "Areias Coloridas",
      categoria: "Artesanato",
      municipio: "Litoral Sul - RN",
      localExposicao: "",
      especialidades: ["Artesanato em areias coloridas", "Garrafas decorativas"],
      bio: "Artesã especializada na tradicional técnica potiguar de composição artística com areias coloridas em garrafas e peças decorativas.",
      whatsapp: [],
      instagram: null,
      foto: "assets/artistas/artist-5.jpeg"
    },
    {
      nome: "Charlene",
      empreendimento: "Pura Art Studio",
      categoria: "Artesanato",
      municipio: "Goianinha - RN",
      localExposicao: "",
      especialidades: ["Colecionáveis", "Brinquedos sensoriais", "Chaveiros em 3D"],
      bio: "No ramo do artesanato há 16 anos, modernizou sua produção com impressão 3D para criar colecionáveis, brinquedos sensoriais e chaveiros que encantam adultos e crianças.",
      whatsapp: ["(84) 99209-8464"],
      instagram: "@Puraartstudio",
      foto: "assets/artistas/artist-6.jpeg"
    },
    {
      nome: "Lara Ludmyla",
      empreendimento: "Trancista Laralud",
      categoria: "Tranças e beleza",
      municipio: "Tibau do Sul - RN (Praia de Pipa)",
      localExposicao: "Atendimento a domicílio em Pipa e região até Goianinha.",
      especialidades: ["Tranças", "Tererés", "Penteados", "Mega hair", "Escova"],
      bio: "Aos 19 anos e com 5 anos de experiência como trancista na Praia de Pipa, realiza atendimentos a domicílio em Pipa e região até Goianinha.",
      whatsapp: ["(84) 98142-3624"],
      instagram: "@trancista_laralud",
      foto: "assets/artistas/artist-7.jpeg"
    },
    {
      nome: "Sylvie",
      empreendimento: "Les Tricots de Sylvie",
      categoria: "Artesanato",
      municipio: "Tibau do Sul - RN (Praia de Pipa)",
      localExposicao: "Praia de Pipa, Tibau do Sul - RN.",
      especialidades: ["Tricô artesanal (duas agulhas)", "Crochê", "Tecelagem em tear"],
      bio: "Iniciou seu ateliê de tricô há 25 anos em Mayu Sumaj (Córdoba, Argentina) e hoje oferece em Pipa criações exclusivas feitas com fios naturais e fantasia.",
      whatsapp: ["+54 9 3541 54-9179"],
      instagram: "@lestricots_de.sylvie",
      foto: "assets/artistas/artist-8.jpeg"
    },
    {
      nome: "Francisco",
      empreendimento: "FC Artesanato",
      categoria: "Artesanato",
      municipio: "Canguaretama - RN (Salém)",
      localExposicao: "Rua João Pereira, 17, Kitnet 7.",
      especialidades: ["Macramê", "Pulseiras", "Colares", "Anéis"],
      bio: "Artesão do bairro Salém em Canguaretama, cria acessórios manuais em macramê como pulseiras, colares e anéis. (Endereço: Rua João Pereira, 17, Kitnet 7).",
      whatsapp: ["(84) 98148-4550"],
      instagram: null,
      foto: "assets/artistas/artist-9.jpeg"
    },
    {
      nome: "Nasirene",
      empreendimento: "Renda de Bilro",
      categoria: "Artesanato",
      municipio: "Litoral Sul - RN",
      localExposicao: "",
      especialidades: ["Renda de bilro tradicional"],
      bio: "Mestra artesã dedicada à preservação e confecção manual da tradicional renda de bilro potiguar.",
      whatsapp: [],
      instagram: null,
      foto: "assets/artistas/artist-10.jpeg"
    }
  ];

  const filters = document.querySelector("#community-filters");
  const grid = document.querySelector("#community-grid");
  const count = document.querySelector("#community-count");
  const empty = document.querySelector("#community-empty");
  const dialog = document.querySelector("#community-dialog");
  const dialogCategory = document.querySelector("#community-dialog-category");
  const dialogTitle = document.querySelector("#community-dialog-title");
  const dialogName = document.querySelector("#community-dialog-name");
  const dialogPhoto = document.querySelector("#community-dialog-photo");
  const dialogMunicipality = document.querySelector("#community-dialog-municipality");
  const dialogSpecialties = document.querySelector("#community-dialog-specialties");
  const dialogBio = document.querySelector("#community-dialog-bio");
  const dialogLocation = document.querySelector("#community-dialog-location");
  const dialogContacts = document.querySelector("#community-dialog-contacts");
  const dialogClose = document.querySelector(".community-dialog__close");

  if (!filters || !grid || !count || !empty || !dialog || !dialogCategory || !dialogTitle ||
      !dialogName || !dialogPhoto || !dialogMunicipality || !dialogSpecialties || !dialogBio ||
      !dialogLocation || !dialogContacts || !dialogClose) {
    return;
  }

  const createPhoto = (profile, className, existingFigure) => {
    const figure = existingFigure || document.createElement("figure");
    const placeholder = document.createElement("span");
    const image = document.createElement("img");
    const initials = profile.nome.split(/\s+/).map((part) => part[0]).slice(0, 2).join("");

    figure.className = className;
    figure.classList.remove("is-unavailable");
    placeholder.className = `${className}-placeholder`;
    placeholder.setAttribute("aria-hidden", "true");
    placeholder.textContent = initials;
    image.className = `${className}-image`;
    image.alt = `${profile.nome} — ${profile.empreendimento}`;
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
      if (image.parentElement !== figure) {
        return;
      }
      figure.classList.add("is-unavailable");
      image.remove();
    }, { once: true });
    image.src = profile.foto;
    figure.replaceChildren(placeholder, image);

    return figure;
  };

  const createContactLink = (href, label, className, ariaLabel) => {
    const link = document.createElement("a");
    link.className = className;
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    link.setAttribute("aria-label", ariaLabel);
    return link;
  };

  const getWhatsappUrl = (phone) => {
    const digits = phone.replace(/\D/g, "");
    const internationalNumber = digits.startsWith("54") || digits.startsWith("55")
      ? digits
      : `55${digits}`;

    return `https://wa.me/${internationalNumber}`;
  };

  const appendContacts = (container, profile, context) => {
    profile.whatsapp.forEach((phone, index) => {
      const label = profile.whatsapp.length > 1 ? `WhatsApp ${index + 1}` : "WhatsApp";
      container.append(createContactLink(
        getWhatsappUrl(phone),
        label,
        "community-action community-action--whatsapp",
        `Abrir WhatsApp de ${profile.nome}: ${phone}`
      ));
    });

    if (profile.instagram) {
      const handle = profile.instagram.replace(/^@/, "").trim();
      container.append(createContactLink(
        `https://instagram.com/${encodeURIComponent(handle)}/`,
        "Instagram",
        "community-action community-action--instagram",
        `Abrir Instagram de ${profile.nome}: ${profile.instagram}`
      ));
    }

    if (container.childElementCount === 0) {
      const note = document.createElement("span");
      note.className = `${context}__no-contact`;
      note.textContent = "Contato não informado.";
      container.append(note);
    }
  };

  const openProfile = (profile) => {
    dialogCategory.textContent = profile.categoria;
    dialogTitle.textContent = profile.empreendimento;
    dialogName.textContent = profile.nome;
    createPhoto(profile, "community-dialog__photo", dialogPhoto);
    dialogMunicipality.textContent = profile.municipio;
    dialogSpecialties.replaceChildren(...profile.especialidades.map((specialty) => {
      const item = document.createElement("li");
      item.textContent = specialty;
      return item;
    }));
    dialogBio.textContent = profile.bio;
    dialogLocation.textContent = profile.localExposicao || "Local de exposição não informado.";
    dialogContacts.replaceChildren();
    appendContacts(dialogContacts, profile, "community-dialog");
    dialog.showModal();
  };

  const createCard = (profile) => {
    const article = document.createElement("article");
    const body = document.createElement("div");
    const badge = document.createElement("p");
    const category = document.createElement("p");
    const title = document.createElement("h3");
    const name = document.createElement("p");
    const specialties = document.createElement("ul");
    const bio = document.createElement("p");
    const actions = document.createElement("div");
    const profileButton = document.createElement("button");

    article.className = "community-card";
    body.className = "community-card__body";
    badge.className = "community-card__municipality";
    badge.textContent = profile.municipio;
    category.className = "community-card__category";
    category.textContent = profile.categoria;
    title.className = "community-card__title";
    title.textContent = profile.empreendimento;
    name.className = "community-card__name";
    name.textContent = profile.nome;
    specialties.className = "community-card__specialties";
    const visibleSpecialties = profile.especialidades.length > 4 ? 3 : 4;
    profile.especialidades.slice(0, visibleSpecialties).forEach((specialty) => {
      const item = document.createElement("li");
      item.textContent = specialty;
      specialties.append(item);
    });
    if (profile.especialidades.length > visibleSpecialties) {
      const remaining = document.createElement("li");
      remaining.className = "community-card__more";
      remaining.textContent = `+${profile.especialidades.length - visibleSpecialties}`;
      specialties.append(remaining);
    }
    bio.className = "community-card__bio";
    bio.textContent = profile.bio;
    actions.className = "community-card__actions";
    appendContacts(actions, profile, "community-card");
    profileButton.className = "community-action community-action--profile";
    profileButton.type = "button";
    profileButton.textContent = "Ver perfil completo";
    profileButton.setAttribute("aria-haspopup", "dialog");
    profileButton.setAttribute("aria-controls", "community-dialog");
    profileButton.addEventListener("click", () => openProfile(profile));
    actions.append(profileButton);
    body.append(badge, category, title, name, specialties, bio, actions);
    article.append(createPhoto(profile, "community-card__photo"), body);

    return article;
  };

  const matchesFilter = (profile, filter) => {
    const municipality = profile.municipio.toLowerCase();
    if (filter === "canguaretama") {
      return municipality.includes("canguaretama");
    }
    if (filter === "goianinha") {
      return municipality.includes("goianinha");
    }
    if (filter === "pipa") {
      return municipality.includes("tibau do sul");
    }
    return true;
  };

  const render = (filter = "all") => {
    const visibleProfiles = profiles.filter((profile) => matchesFilter(profile, filter));

    filters.querySelectorAll("[data-community-filter]").forEach((button) => {
      const isActive = button.dataset.communityFilter === filter;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    grid.setAttribute("aria-busy", "true");
    grid.replaceChildren(...visibleProfiles.map(createCard));
    grid.setAttribute("aria-busy", "false");
    count.textContent = `${visibleProfiles.length} ${visibleProfiles.length === 1 ? "perfil" : "perfis"}`;
    empty.hidden = visibleProfiles.length !== 0;
  };

  filters.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }
    const button = event.target.closest("[data-community-filter]");
    if (button && filters.contains(button)) {
      render(button.dataset.communityFilter);
    }
  });

  dialogClose.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  render();
})();
