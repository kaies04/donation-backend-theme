
<template>
    <div class="container mt-5">
      <h2>Add New Organization</h2>
      <form @submit.prevent="addOrganization">
        <div class="row">
            
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="name" class="form-label">Organization Name</label>
                    <input type="text" class="form-control" id="name" v-model="organization.name" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="address" class="form-label">Address</label>
                    <input type="text" class="form-control" id="address" v-model="organization.address" required>
                </div>
            </div>
            
            <button type="submit" class="btn btn-primary">Add organizaation</button>
        </div>
        
        
        </form>
    </div>
</template>

<script>
    import DataService from "../../services/DataService";
    export default {
        name: 'OrganizationCreate',
        data() {
            return {
                // propertyData:[],
                organization: {
                    name: '',
                    address: '',
                }
            };
        },
        props: {
        msg: String
        },methods: {
            addOrganization() {
                DataService.AddOrganization(this.organization)
                .then(response => {
                    console.log(response.data);
                    alert("Unit added successfully!");
                    this.$router.push({ name: 'org' });
                })
                .catch(e => {
                    console.log(e);
                });
            }
        }, 
    };
</script>
