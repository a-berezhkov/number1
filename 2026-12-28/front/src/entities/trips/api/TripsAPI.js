import axiosInstance from "../../../shared/lib/axiosInstance";

class TripsAPI {
  static async getTrips() {
    const { data } = await axiosInstance.get(`/trips`);
    return data;
  }

  static async getTrip(id) {
    const { data } = await axiosInstance.get(`/trips/${id}`);
    return data;
  }

  static async createTrips(character) {
    const { data } = await axiosInstance.post(`/trips`, character);
    return data;
  }

  static async updateTrips(id, character) {
    const { data } = await axiosInstance.put(`/trips/${id}`, character);
    return data;
  }

  static async deleteTrips(id) {
    const { data } = await axiosInstance.delete(`/trips/${id}`);
    return data;
  }
}

export default TripsAPI;
