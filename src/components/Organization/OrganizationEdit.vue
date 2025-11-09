<template>
    <div class="container mt-5">
      <h2>Update Organization</h2>
      <form @submit.prevent="UpdateOrganization">
        <div class="row">
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="name" class="form-label">Organization Name</label>
                    <input type="text" class="form-control" id="name" v-model="organization.name" required>
                </div>
            </div>
            <div class="col-md-8">
                <div class="mb-3">
                    <label for="address" class="form-label">Address</label>
                    <input type="text" class="form-control" id="address" v-model="organization.address" required>
                </div>
            </div>
        </div>
        
            
            <button type="submit" @click="UpdateOrganization" class="btn btn-primary">Update organization</button>
        
        </form>
    </div>
</template>

<script>
    import DataService from "../../services/DataService";
    export default {
        name: 'OrganizationEdit',
        data() {
            return {
                organization: {
                    name: '',
                    address: '',
                }
            };
        },
        props: {
        msg: String
        },
          methods: {
            getOrganization(id) {
                DataService.SingleOrganization(id)
                .then(response => {
                    if(response.data) this.organization = response.data;
                    else alert(response.data.error || 'Failed to load organization');
                })
                .catch(e => console.log(e));
            },
            UpdateOrganization() {
                const id = this.$route.params.id;

                // update
                DataService.UpdateOrganization(id, this.organization)
                .then(response => {
                    console.log(response.data);
                    this.$router.push({ name: 'org' });
                })
                .catch(e => console.log(e));
            }
        },
        mounted() {
            const id = this.$route.params.id;
            if (id) this.getOrganization(id);
        }
    };
</script>
