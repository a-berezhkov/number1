// {
//     "user": {
//         "id": 1,
//         "name": "Admin",
//         "email": "admin@example.com",
//         "role": "admin",
//         "isBlocked": false,
//         "createdAt": "2026-12-07T05:09:12.845Z",
//         "updatedAt": "2026-12-07T05:09:12.845Z"
//     },
//     "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc5NjYyMDU5NywiZXhwIjoxNzk2NjI0MTk3fQ.ZKoVVaCIjbiG2Nuy5432BWe_xeS5iH73M0DSNFETYGQ",
//     "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImlhdCI6MTc5NjYyMDU5NywiZXhwIjoxNzk3MjI1Mzk3fQ.rx7PTnjYIBs_fS7-AmOHzemfPyyvq_fOCTRGdE2goQE"
// }

export const setStorageUser = (user) => {
  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
    return user;
  }
};

export const getStorageUser = () => {
  return localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null;
};

export const setAccessToken = (token) => {
  if (token) {
    localStorage.setItem("accessToken", token);
    return token;
  }
};

export const getAccessToken = () => {
  return localStorage.getItem("accessToken");
};

export const setRefreshToken = (token) => {
  if (token) {
    localStorage.setItem("refreshToken", token);
    return token;
  }
};

export const getRefreshToken = () => {
  return localStorage.getItem("refreshToken");
};

export const clearUserStorage = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
};
