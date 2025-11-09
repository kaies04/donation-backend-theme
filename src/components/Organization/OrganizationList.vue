<!-- <template>
     
    <div class="container mt-5">
      <h3><strong>All OrganizatiOn</strong></h3>
      <router-link to="/add_organization" class="btn btn-primary mb-3">Add New organization</router-link>
      <div class="row">
        <div class="col-12">
          <table class="table">
            <tr>
              <th>#SL</th>
              <th>OrganizatiOn Name</th>
              <th>Address</th>
              
              <th>Actions</th>
            </tr>
            <tr v-for="org in orgData" :key="org.id">
              <td>{{ org.id }}</td>
              <td>{{ org.name }}</td>
              <td>{{ org.address }}</td>
              <td>
                <router-link :to="'/organization/edit/'+org.id" class="btn btn-sm btn-primary me-2">Edit</router-link>
                <button @click="DeleteCampaign(org.id)" class="btn btn-sm btn-danger">Delete</button>
                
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
        orgData:[],
      };
    },
    props: {
      msg: String
    },methods: {
      getData() {
        DataService.OrganizationList()
          .then(response => {
            if(response.data)
              this.orgData= response.data;
            else
              alert(response.data.error)
          })
          .catch(e => {
            console.log(e);
        });
      },
      DeleteCampaign(id) {
        DataService.DeleteCampaign(id)
          .then(response => {
            console.log(response.data);
            alert('campaign deleted successfully!');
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
</script> -->
<template>
  <div class="container mt-5">
    <h3><strong>All Organizations</strong></h3>
    <router-link to="/add_organization" class="btn btn-primary mb-3">
      Add New Organization
    </router-link>

    <div class="row">
      <div class="col-12">
        <table class="table">
          <thead>
            <tr>
              <th>#SL</th>
              <th>Organization Name</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(org, index) in orgData" :key="org.id">
              <td>{{ index + 1 }}</td>
              <td>{{ org.name }}</td>
              <td>{{ org.address }}</td>
              <td>
                <router-link
                  :to="'/organization/edit/' + org.id"
                  class="btn btn-sm btn-primary me-2"
                >
                  Edit
                </router-link>
                <button
                  @click="DeleteOrganization(org.id)"
                  class="btn btn-sm btn-danger"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import DataService from "../../services/DataService";

export default {
  name: "OrganizationList",
  data() {
    return {
      orgData: [],
    };
  },
  methods: {
    getData() {
      DataService.OrganizationList()
        .then((response) => {
          if (response.data) this.orgData = response.data;
          else alert(response.data.error);
        })
        .catch((e) => console.log(e));
    },
    DeleteOrganization(id) {
      if (!id) return alert("Organization ID not found!");
      DataService.DeleteOrganization(id)
        .then(() => {
          alert("Organization deleted successfully!");
          this.getData();
        })
        .catch((e) => console.log(e));
    },
  },
  mounted() {
    this.getData();
  },
};
</script>
