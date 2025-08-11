// Preloaded categories
const defaultCategories = [
  "Diver",
  "Dress",
  "Chronograph",
  "Field",
  "GMT / Dual Time",
  "Independent / Specialty"
];

// Load saved watches from local storage or start with sample Rolex Datejust
let watches = JSON.parse(localStorage.getItem("watches")) || [
  {
    brand: "Rolex",
    model: "Datejust",
    category: "Dress",
    comments: "Fluted bezel, jubilee bracelet, silver dial — timeless classic."
  }
];

// DOM elements
const watchList = document.getElementById("watchList");
const addWatchBtn = document.getElementById("addWatchBtn");
const watchFormContainer = document.getElementById("watchFormContainer");
const formTitle = document.getElementById("formTitle");
const brandInput = document.getElementById("brandInput");
const modelInput = document.getElementById("modelInput");
const categoryInput = document.getElementById("categoryInput");
const commentsInput = document.getElementById("commentsInput");
const saveWatchBtn = document.getElementById("saveWatchBtn");
const cancelBtn = document.getElementById("cancelBtn");
const editIndex = document.getElementById("editIndex");
const categoryFilter = document.getElementById("categoryFilter");

// Populate categories
function populateCategories() {
  categoryInput.innerHTML = "";
  defaultCategories.forEach(cat => {
    let option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryInput.appendChild(option);
  });

  categoryFilter.innerHTML = '<option value="all">All</option>';
  defaultCategories.forEach(cat => {
    let option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}

// Display watches
function displayWatches() {
  watchList.innerHTML = "";
  const filterValue = categoryFilter.value;
  watches
    .filter(w => filterValue === "all" || w.category === filterValue)
    .forEach((watch, index) => {
      const card = document.createElement("div");
      card.classList.add("watchCard");

      const categoryTag = document.createElement("div");
      categoryTag.classList.add("categoryTag");
      categoryTag.textContent = watch.category;
      card.appendChild(categoryTag);

      const title = document.createElement("h3");
      title.textContent = `${watch.brand} ${watch.model}`;
      card.appendChild(title);

      const comments = document.createElement("p");
      comments.textContent = watch.comments;
      card.appendChild(comments);

      const btnContainer = document.createElement("div");
      btnContainer.classList.add("cardBtns");

      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.classList.add("editBtn");
      editBtn.onclick = () => editWatch(index);
      btnContainer.appendChild(editBtn);

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.classList.add("deleteBtn");
      deleteBtn.onclick = () => deleteWatch(index);
      btnContainer.appendChild(deleteBtn);

      card.appendChild(btnContainer);
      watchList.appendChild(card);
    });
}

// Show add form
addWatchBtn.onclick = () => {
  formTitle.textContent = "Add New Watch";
  brandInput.value = "";
  modelInput.value = "";
  commentsInput.value = "";
  editIndex.value = "";
  watchFormContainer.classList.remove("hidden");
};

// Cancel form
cancelBtn.onclick = () => {
  watchFormContainer.classList.add("hidden");
};

// Save watch
saveWatchBtn.onclick = () => {
  const brand = brandInput.value.trim();
  const model = modelInput.value.trim();
  const category = categoryInput.value;
  const comments = commentsInput.value.trim();

  if (!brand || !model) {
    alert("Brand and model are required!");
    return;
  }

  const watchData = { brand, model, category, comments };

  if (editIndex.value) {
    watches[editIndex.value] = watchData;
  } else {
    watches.push(watchData);
  }

  localStorage.setItem("watches", JSON.stringify(watches));
  watchFormContainer.classList.add("hidden");
  displayWatches();
};

// Edit watch
function editWatch(index) {
  formTitle.textContent = "Edit Watch";
  brandInput.value = watches[index].brand;
  modelInput.value = watches[index].model;
  categoryInput.value = watches[index].category;
  commentsInput.value = watches[index].comments;
  editIndex.value = index;
  watchFormContainer.classList.remove("hidden");
}

// Delete watch
function deleteWatch(index) {
  if (confirm("Are you sure you want to delete this watch?")) {
    watches.splice(index, 1);
    localStorage.setItem("watches", JSON.stringify(watches));
    displayWatches();
  }
}

// Filter change
categoryFilter.onchange = displayWatches;

// Init
populateCategories();
displayWatches();
