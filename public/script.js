// API Configuration
const API_BASE_URL = "http://localhost:3000/api"; // Adjust this to match your server port

// DOM Elements
const shortenForm = document.getElementById("shortenForm");
const urlInput = document.getElementById("urlInput");
const resultsSection = document.getElementById("resultsSection");
const shortUrl = document.getElementById("shortUrl");
const originalUrl = document.getElementById("originalUrl");
const createdAt = document.getElementById("createdAt");
const copyBtn = document.getElementById("copyBtn");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const urlDetails = document.getElementById("urlDetails");
const detailShortCode = document.getElementById("detailShortCode");
const detailOriginalUrl = document.getElementById("detailOriginalUrl");
const detailCreatedAt = document.getElementById("detailCreatedAt");
const detailUpdatedAt = document.getElementById("detailUpdatedAt");
const detailAccessCount = document.getElementById("detailAccessCount");

const updateBtn = document.getElementById("updateBtn");
const deleteBtn = document.getElementById("deleteBtn");
const updateModal = document.getElementById("updateModal");
const updateForm = document.getElementById("updateForm");
const updateUrlInput = document.getElementById("updateUrlInput");
const closeModal = document.getElementById("closeModal");
const cancelUpdate = document.getElementById("cancelUpdate");

const loadingSpinner = document.getElementById("loadingSpinner");
const toastContainer = document.getElementById("toastContainer");

// Global variables
let currentShortCode = null;

// Utility Functions
function showLoading() {
  loadingSpinner.style.display = "flex";
}

function hideLoading() {
  loadingSpinner.style.display = "none";
}

function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleString();
}

function copyToClipboard(text) {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      showToast("URL copied to clipboard!");
    })
    .catch(() => {
      showToast("Failed to copy URL", "error");
    });
}

// API Functions
async function shortenUrl(url) {
  try {
    const response = await fetch(`${API_BASE_URL}/shorten`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to shorten URL");
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

async function getUrlDetails(code) {
  try {
    const response = await fetch(`${API_BASE_URL}/shorten/${code}`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "URL not found");
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

async function getUrlStats(code) {
  try {
    const response = await fetch(`${API_BASE_URL}/shorten/${code}/stats`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "URL not found");
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

async function updateUrl(code, newUrl) {
  try {
    const response = await fetch(`${API_BASE_URL}/shorten/${code}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url: newUrl }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to update URL");
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

async function deleteUrl(code) {
  try {
    const response = await fetch(`${API_BASE_URL}/shorten/${code}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to delete URL");
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

// Event Handlers
async function handleShortenForm(e) {
  e.preventDefault();

  const url = urlInput.value.trim();
  if (!url) {
    showToast("Please enter a valid URL", "error");
    return;
  }

  showLoading();

  try {
    const result = await shortenUrl(url);
    const data = result.data;

    // Display results
    shortUrl.value = `http://localhost:3000/${data.shortCode}`;
    originalUrl.textContent = data.url;
    createdAt.textContent = formatDate(data.createdAt);

    resultsSection.style.display = "block";
    resultsSection.scrollIntoView({ behavior: "smooth" });

    showToast("URL shortened successfully!");

    // Clear form
    urlInput.value = "";
  } catch (error) {
    showToast(error.message, "error");
  } finally {
    hideLoading();
  }
}

async function handleSearch() {
  const code = searchInput.value.trim();
  if (!code) {
    showToast("Please enter a short code", "error");
    return;
  }

  showLoading();

  try {
    const result = await getUrlStats(code);
    const data = result.data;

    // Display URL details
    detailShortCode.textContent = data.shortCode;
    detailOriginalUrl.textContent = data.url;
    detailCreatedAt.textContent = formatDate(data.createdAt);
    detailUpdatedAt.textContent = formatDate(data.updatedAt);
    detailAccessCount.textContent = data.accessCount || 0;

    currentShortCode = data.shortCode;
    urlDetails.style.display = "block";
    urlDetails.scrollIntoView({ behavior: "smooth" });

    showToast("URL details loaded successfully!");
  } catch (error) {
    showToast(error.message, "error");
    urlDetails.style.display = "none";
  } finally {
    hideLoading();
  }
}

async function handleUpdate() {
  if (!currentShortCode) {
    showToast("No URL selected for update", "error");
    return;
  }

  updateUrlInput.value = detailOriginalUrl.textContent;
  updateModal.style.display = "flex";
}

async function handleUpdateSubmit(e) {
  e.preventDefault();

  const newUrl = updateUrlInput.value.trim();
  if (!newUrl) {
    showToast("Please enter a valid URL", "error");
    return;
  }

  showLoading();

  try {
    await updateUrl(currentShortCode, newUrl);

    // Refresh the details
    const result = await getUrlStats(currentShortCode);
    const data = result.data;

    detailOriginalUrl.textContent = data.url;
    detailUpdatedAt.textContent = formatDate(data.updatedAt);

    updateModal.style.display = "none";
    showToast("URL updated successfully!");
  } catch (error) {
    showToast(error.message, "error");
  } finally {
    hideLoading();
  }
}

async function handleDelete() {
  if (!currentShortCode) {
    showToast("No URL selected for deletion", "error");
    return;
  }

  if (!confirm("Are you sure you want to delete this URL? This action cannot be undone.")) {
    return;
  }

  showLoading();

  try {
    const response = await deleteUrl(currentShortCode);
    if (response.status === 204) {
      urlDetails.style.display = "none";
      searchInput.value = "";
      currentShortCode = null;
      showToast("URL deleted successfully!");
    } else {
      throw new Error("Failed to delete URL");
    }
  } catch (error) {
    showToast(error.message, "error");
  } finally {
    hideLoading();
  }
}

function handleCopyUrl() {
  copyToClipboard(shortUrl.value);
}

function handleCloseModal() {
  updateModal.style.display = "none";
}

function handleCancelUpdate() {
  updateModal.style.display = "none";
}

// Event Listeners
shortenForm.addEventListener("submit", handleShortenForm);
copyBtn.addEventListener("click", handleCopyUrl);
searchBtn.addEventListener("click", handleSearch);
updateBtn.addEventListener("click", handleUpdate);
deleteBtn.addEventListener("click", handleDelete);
updateForm.addEventListener("submit", handleUpdateSubmit);
closeModal.addEventListener("click", handleCloseModal);
cancelUpdate.addEventListener("click", handleCancelUpdate);

// Close modal when clicking outside
updateModal.addEventListener("click", (e) => {
  if (e.target === updateModal) {
    handleCloseModal();
  }
});

// Handle Enter key in search input
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    handleSearch();
  }
});

// Handle Enter key in URL input
urlInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    handleShortenForm(e);
  }
});

// Initialize the application
document.addEventListener("DOMContentLoaded", () => {
  console.log("URL Shortener Frontend Loaded");

  // Check if the API is accessible
  fetch(`${API_BASE_URL}/shorten/test`)
    .then(() => {
      console.log("API connection successful");
    })
    .catch(() => {
      console.warn("API connection failed - make sure the server is running");
      showToast("Warning: Cannot connect to API server", "warning");
    });
});
