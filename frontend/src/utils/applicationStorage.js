export const saveApplicationId = (id) => {
  localStorage.setItem("applicationId", id);
};

export const getApplicationId = () => {
  return localStorage.getItem("applicationId");
};

export const saveOwnerId = (id) => {
  localStorage.setItem("ownerId", id);
};

export const getOwnerId = () => {
  return localStorage.getItem("ownerId");
};

export const saveToken = (token) => {
  localStorage.setItem("token", token);
};

export const getToken = () => {
  return localStorage.getItem("token");
};
