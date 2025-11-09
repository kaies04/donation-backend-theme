import http from "../http-common";


class DataService {
  login(data) {
    return http.post("/login", data);
  }
  register(data) {
    return http.post("/register", data);
  }
  OrganizationList(){
    return http.get(`/organizations`);
  }
  SingleOrganization(id){
    return http.get (`/organizations/${id}`);
  }
  UpdateOrganization(id,data){
    return http.put(`/organizations/${id}`,data);
  }
  DeleteOrganization(id){
    return http .delete(`/organizations/${id}`);
  }
  AddOrganization(data){
    return http.post("/organizations",data);
  }
  //donation

  DonationList(){
    return http.get(`/donation`);
  }
  SingleDonation(id){
    return http.get (`/donation/${id}`);
  }
  UpdateDonation(id,data){
    return http.put(`/donation/${id}`,data);
  }
  DeleteDonation(id){
    return http .delete(`/donation/${id}`);
  }
  AddDonation(data){
    return http.post("/donation",data);
  }
  //donor

  DonorList(){
    return http.get(`/donor`);
  }
  SingleDonor(id){
    return http.get (`/donor/${id}`);
  }
  UpdateDonor(id,data){
    return http.put(`/donor/${id}`,data);
  }
  DeleteDonor(id){
    return http .delete(`/donor/${id}`);
  }
  AddDonor(data){
    return http.post("/donor",data);
  }
  //campaign

  
  CampaignList(){
    return http.get(`/campaign`);
  }
  SingleCampaign(id){
    return http.get (`/campaign/${id}`);
  }
  UpdateCampaign(id,data){
    const config = {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    };
    return http.post(`/campaign/${id}`,data, config);
  }
  DeleteCampaign(id){
    return http .delete(`/campaign/${id}`);
  }
  AddCampaign(data){
    const config = {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    };
    return http.post("/campaign", data, config);
}
//   UnitList() {
//     return http.get(`/units`);
//   }
//   SingleUnit(id) {
//     return http.get(`/units/${id}`);
//   }
//   UpdateUnit(id, data) {
//     return http.put(`/units/${id}`, data);
//   }
//   DeleteUnit(id) {
//     return http.delete(`/units/${id}`);
//   }
//   AddUnit(data) {
//     return http.post("/units", data);
//   }
//   PropartyList() {
//     return http.get(`/properties`);
//   }
}

export default new DataService();