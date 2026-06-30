let filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  contrast: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  saturation: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  hueRotation: {
    value: 0,
    min: 0,
    max: 360,
    unit: "deg",
  },
  blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px",
  },
  grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  opacity: {
    value: 100,
    min: 0,
    max: 100,
    unit: "%",
  },
  invert: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
};

const presets = {
  vintage: {
    brightness: 110,
    contrast: 90,
    saturation: 75,
    hueRotation: 10,
    blur: 0,
    grayscale: 15,
    sepia: 45,
    opacity: 100,
    invert: 0,
  },

  oldSchool: {
    brightness: 105,
    contrast: 120,
    saturation: 60,
    hueRotation: 0,
    blur: 0,
    grayscale: 40,
    sepia: 60,
    opacity: 100,
    invert: 0,
  },

  faded: {
    brightness: 115,
    contrast: 75,
    saturation: 70,
    hueRotation: 0,
    blur: 1,
    grayscale: 10,
    sepia: 15,
    opacity: 90,
    invert: 0,
  },

  classic: {
    brightness: 105,
    contrast: 110,
    saturation: 95,
    hueRotation: 0,
    blur: 0,
    grayscale: 5,
    sepia: 10,
    opacity: 100,
    invert: 0,
  },

  warm: {
    brightness: 108,
    contrast: 105,
    saturation: 120,
    hueRotation: 15,
    blur: 0,
    grayscale: 0,
    sepia: 20,
    opacity: 100,
    invert: 0,
  },

  cool: {
    brightness: 100,
    contrast: 110,
    saturation: 110,
    hueRotation: 180,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  cinematic: {
    brightness: 95,
    contrast: 135,
    saturation: 85,
    hueRotation: 5,
    blur: 0,
    grayscale: 10,
    sepia: 5,
    opacity: 100,
    invert: 0,
  },

  dramatic: {
    brightness: 90,
    contrast: 160,
    saturation: 130,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  noir: {
    brightness: 95,
    contrast: 150,
    saturation: 0,
    hueRotation: 0,
    blur: 0,
    grayscale: 100,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  dreamy: {
    brightness: 115,
    contrast: 85,
    saturation: 115,
    hueRotation: 10,
    blur: 3,
    grayscale: 0,
    sepia: 10,
    opacity: 95,
    invert: 0,
  },

  retro: {
    brightness: 110,
    contrast: 95,
    saturation: 140,
    hueRotation: 20,
    blur: 0,
    grayscale: 10,
    sepia: 30,
    opacity: 100,
    invert: 0,
  },

  polaroid: {
    brightness: 115,
    contrast: 90,
    saturation: 105,
    hueRotation: 5,
    blur: 0,
    grayscale: 5,
    sepia: 25,
    opacity: 100,
    invert: 0,
  },
};

const filtersGroup = document.querySelector(".filters-group");
const presetsGroup = document.querySelector(".presets-group");
const imageInput = document.querySelector("#image-input");
const imageCanvas = document.querySelector(".image-preview");
const resetButton = document.querySelector("#reset");
const downloadButton = document.querySelector("#download");
const canvasCtx = imageCanvas.getContext("2d");

let file = null;
let image = null;

function createFilterelement(name, unit = "%", value, min, max) {
  const filterEl = document.createElement("div");
  filterEl.classList.add("filter");

  const filterName = document.createElement("p");
  filterName.textContent = name;

  const filterInput = document.createElement("input");
  filterInput.name = name;
  filterInput.type = "range";
  filterInput.min = min;
  filterInput.max = max;
  filterInput.value = value;

  filterEl.append(filterName, filterInput);
  filtersGroup.appendChild(filterEl);

  filterInput.addEventListener("input", () => {
    filters[name].value = filterInput.value;
    applyFilter();
  });
}

for (let filter in filters) {
  createFilterelement(
    filter,
    filters[filter].unit,
    filters[filter].value,
    filters[filter].min,
    filters[filter].max,
  );
}

function createPresets(name) {
  const button = document.createElement("button");
  button.textContent = name;
  button.name = name;
  button.classList.add("btn");

  presetsGroup.appendChild(button);

  button.addEventListener("click", setPresets);
}

for (let preset in presets) {
  createPresets(preset);
}

function displayImage(e) {
  file = e.target.files[0];
  const imagePlaceholder = document.querySelector(".placeholder");
  imagePlaceholder.style.display = "none";

  const img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = () => {
    imageCanvas.style.display = "block";
    image = img;
    imageCanvas.classList.add(
      `${img.width > img.height ? "landscape" : "portrait"}`,
    );
    imageCanvas.width = img.width;
    imageCanvas.height = img.height;
    canvasCtx.drawImage(img, 0, 0);
  };
}

imageInput.addEventListener("change", displayImage);

function applyFilter() {
  canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
  canvasCtx.filter = `
  brightness(${filters.brightness.value}${filters.brightness.unit}) 
  contrast(${filters.contrast.value}${filters.contrast.unit}) 
  saturate(${filters.saturation.value}${filters.saturation.unit}) 
  hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit}) 
  blur(${filters.blur.value}${filters.blur.unit}) 
  grayscale(${filters.grayscale.value}${filters.grayscale.unit}) 
  sepia(${filters.sepia.value}${filters.sepia.unit}) 
  opacity(${filters.opacity.value}${filters.opacity.unit}) 
  invert(${filters.invert.value}${filters.invert.unit}) 
  `;
  canvasCtx.drawImage(image, 0, 0);
}

function downloadImage() {
  const link = document.createElement("a");
  link.download = "edited-image.png";
  link.href = imageCanvas.toDataURL();
  link.click();
}

resetButton.addEventListener("click", resetFilters);
downloadButton.addEventListener("click", downloadImage);

function updateFilterValue() {
  const filterInputs = document.querySelectorAll(".filter>input");
  filterInputs.forEach((filterInput) => {
    filterInput.value = filters[filterInput.name].value;
  });
}

function resetFilters() {
  filters = {
    brightness: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    contrast: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    saturation: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    hueRotation: {
      value: 0,
      min: 0,
      max: 360,
      unit: "deg",
    },
    blur: {
      value: 0,
      min: 0,
      max: 20,
      unit: "px",
    },
    grayscale: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },
    sepia: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },
    opacity: {
      value: 100,
      min: 0,
      max: 100,
      unit: "%",
    },
    invert: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },
  };
  applyFilter();
  updateFilterValue();
}

function setPresets(e) {
  let presetName = e.target.name;

  for (property in presets[presetName]) {
    filters[property].value = presets[presetName][property];
  }
  applyFilter();
  updateFilterValue();
}
