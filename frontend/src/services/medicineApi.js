const API_URL = "http://localhost:5000/api/medicines";

export const getAllMedicines = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch medicines");
  }

  const result = await response.json();

  return result.data;
};

export const getMedicineStatistics = async () => {
  const response = await fetch(`${API_URL}/statistics`);

  if (!response.ok) {
    throw new Error("Failed to fetch medicine statistics");
  }

  const result = await response.json();

  return result.data;
};

export const searchMedicines = async (name) => {
  const response = await fetch(
    `${API_URL}/search?name=${encodeURIComponent(name)}`
  );

  if (!response.ok) {
    throw new Error("Failed to search medicines");
  }

  const result = await response.json();

  return result.data;
};