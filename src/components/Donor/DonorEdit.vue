<template>
    <div class="container mt-5">
        <h2>Update Donor</h2>
        <form @submit.prevent="UpdateDonor">
        <div class="row">
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="name" class="form-label">Name</label>
                    <input type="text" class="form-control" id="name" v-model="donor.name" required>
                </div>
            </div>
           
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="email" class="form-label">Email</label>
                    <input type="email" class="form-control" id="email" v-model="donor.email" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="phone" class="form-label">Phone</label>
                    <input type="phone" class="form-control" id="phone" v-model="donor.phone" required>
                </div>
            </div>
         
             <div class="col-md-4">
                <div class="mb-3">
                    <label for="type" class="form-label">Type</label>
                    <select class="form-control" id="type" v-model="donor.type" required>
                    <option value="individual">Individual</option>
                    <option value="organization">Organization</option>
                    </select>
                </div>
            </div> 
        </div> 
           
            <button type="submit" @click="UpdateDonor" class="btn btn-primary">Edit Donor</button>
        </form>
    </div>
</template>

<script>
    import DataService from "../../services/DataService";
    export default {
        name: 'DonorEdit',
        data() {
            return {
                propertyData:[],
                donor: {
                     name: '',
                     email: '',
                     phone: '',
                     type: '',
                }
            };
        },
        props: {
        msg: String
        },
        methods: {
            getDonor(id) {
                DataService.SingleDonor(id)
                .then(response => {
                    if(response.data) this.donor = response.data;
                    else alert(response.data.error || 'Failed to load unit');
                })
                .catch(e => console.log(e));
            },
            UpdateDonor() {
                const id = this.$route.params.id;

                // update
                DataService.UpdateDonor(id, this.donor)
                .then(response => {
                    console.log(response.data);
                    this.$router.push({ name: 'donor' });
                })
                .catch(e => console.log(e));
            }
        },
        mounted() {
            const id = this.$route.params.id;
            if (id) this.getDonor(id);
        }
    }
</script>