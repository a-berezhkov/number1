class AdsAPI {
  /**
   * Get all categories
   * @returns []
   */
  static async getAds() {
    const res = await fetch(import.meta.env.VITE_BASE_URL + "ads");
    return await res.json();
  }
  /**
   * Get one Category
   * @param {number} id
   * @returns  {}
   */
  static async getAd(id) {
    const res = await fetch(import.meta.env.VITE_BASE_URL + `ads/${id}`);
    return await res.json();
  }
}

export default AdsAPI;
