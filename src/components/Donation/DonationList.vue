<template>
     
    <div class="container mt-5">
      <h3><strong>All Donation</strong></h3>
      <router-link to="/add_donation" class="btn btn-primary mb-3">Add New Donation</router-link>
      <div class="row">
        <div class="col-12">
          <table class="table">
            <tr>
              
              <th>#SL</th>
              <th>Campaign</th>
              <th>Donor</th>
              <th>Amount</th>
              <th>currency</th>
              <th>Method</th>
              <th>transaction_id</th>
              <th>status</th>
              
              <th>Actions</th>
            </tr>
            <tr v-for="donation in donationData" :key="donation.id">
              <td>{{ donation.id }}</td>
              <td>{{ donation.campaign.title }}</td>
              <td>{{ donation.donor.name }} {{ donation.donor.phone }}</td>
              <td>{{ donation.amount }}</td>
              <td>{{ donation.currency }}</td>
              <td>{{ donation.method }}</td>
              <td>{{ donation.transaction_id }}</td>
              <td>{{ donation.status }}</td>
              <td>
                <router-link :to="'/donation/edit/'+donation.id" class="btn btn-sm btn-primary me-2">Edit</router-link>
                <button @click="DeleteDonation(donation.id)" class="btn btn-sm btn-danger">Delete</button>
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
    name: 'DonationList',
    data() {
      return {
        donationData:[],
      };
    },
    props: {
      msg: String
    },methods: {
      getData() {
        DataService.DonationList()
          .then(response => {
            if(response.data)
              this.donationData= response.data;
            else
              alert(response.data.error)
          })
          .catch(e => {
            console.log(e);
        });
      },
      DeleteDonation(id) {
        DataService.DeleteDonation(id)
          .then(response => {
            console.log(response.data);
            alert('Donation deleted successfully!');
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


