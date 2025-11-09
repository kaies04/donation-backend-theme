<template>
     
    <div class="container mt-5">
      <h3><strong>All Campaign</strong></h3>
      <router-link to="/add_campaign" class="btn btn-primary mb-3">Add New Campaign</router-link>
      <div class="row">
        <div class="col-12">
          <table class="table">
            <tr>
              <th>#SL</th>
              <th>Organization Id</th>
              <th>Title</th>
              <th>Goal Amount</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
            <tr v-for="camp in campaignData" :key="camp.id">
              <td>{{ camp.id }}</td>
              <td>{{ camp.org_id }}</td>
              <td>{{ camp.title }}</td>
              <td>{{ camp.goal_amount }}</td>
              <td>{{ camp.start_date }}</td>
              <td>{{ camp.end_date }}</td>
              <td>{{ camp.status }}</td>
              <td><img :src="camp.image"/></td>
              <td>
                <router-link :to="'/campaign/edit/'+camp.id" class="btn btn-sm btn-primary me-2">Edit</router-link>
                <button @click="DeleteOrganization(unit.id)" class="btn btn-sm btn-danger">Delete</button>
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
    name: 'CampaignList',
    data() {
      return {
        campaignData:[],
      };
    },
    props: {
      msg: String
    },methods: {
      getData() {
        DataService.CampaignList()
          .then(response => {
            if(response.data)
              this.campaignData= response.data;
            else
              alert(response.data.error)
          })
          .catch(e => {
            console.log(e);
        });
      },
      DeleteOrganization(id) {
        DataService.DeleteOrganization(id)
          .then(response => {
            console.log(response.data);
            alert('Campaign deleted successfully!');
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
