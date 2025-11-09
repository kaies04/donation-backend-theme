<template>
     
    <div class="container mt-5">
      <h3><strong>All Donor</strong></h3>
      <router-link to="/add_donor" class="btn btn-primary mb-3">Add New Donor</router-link>
      <div class="row">
        <div class="col-12">
          <table class="table">
            <tr>
              
              <th>#SL</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Type</th>
              
              
              <th>Actions</th>
            </tr>
            <tr v-for="donor in donorData" :key="donor.id">
              <td>{{ donor.id }}</td>
              <td>{{ donor.name}}</td>
              <td>{{ donor.email}}</td>
              <td>{{ donor.phone}}</td>
              <td>{{ donor.type}}</td>
              
              

              
              <td>
                <router-link :to="'/edit_donor/'+donor.id" class="btn btn-sm btn-primary me-2">Edit</router-link>
                <button @click="DeleteDonor(campaign.id)" class="btn btn-sm btn-danger">Delete</button>
              </td>
            </tr>
          </table>
        </div>
      </div>
    </div>
    
</template>

<script>
  import DataService from "../../services/DataService";
  export default {
    name: 'DonorList',
    data() {
      return {
        donorData:[],
      };
    },
    props: {
      msg: String
    },methods: {
      getData() {
        DataService.DonorList()
          .then(response => {
            if(response.data)
              this.donorData= response.data;
            else
              alert(response.data.error)
          })
          .catch(e => {
            console.log(e);
        });
      },
      DeleteDonor(id) {
        DataService.DeleteDonation(id)
          .then(response => {
            console.log(response.data);
            alert('Donor deleted successfully!');
            this.getData(); // Refresh the list
          })
          .catch(e => {
            console.log(e);
        });
      }
    }, mounted() {
      this.getData();
    }
  }
</script>
