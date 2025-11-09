<template>
    <div class="container mt-5">
      <h2>Add New Donor</h2>
      <form @submit.prevent="addDonor">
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
            <button type="submit" class="btn btn-primary">Add Donor</button>
        
        </form>
    </div>
</template>

<script>
    import DataService from "../../services/DataService";
    export default {
        name: 'DonorCreate',
        data() {
            return {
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
        },methods: {
            
            addDonor() {
                DataService.AddDonor(this.donor)
                .then(response => {
                    console.log(response.data);
                    alert("Donor added successfully!");
                    this.$router.push({ name: 'donor' });
                })
                .catch(e => {
                    console.log(e);
                });
            }
        }, 
    };
</script>