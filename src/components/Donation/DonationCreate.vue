<template>
    <div class="container mt-5">
      <h2>Add New Campaign</h2>
      <form @submit.prevent="addDonation">
        <div class="row">
            <!-- <div class="col-md-4">
                <div class="mb-3">
                    <label for="property_id" class="form-label">Property ID</label>
                    <select class="form-control" id="property_id" v-model="unit.property_id" required>
                        <option value="" selected>Select Property</option>
                        <option v-for="property in propertyData" :key="property.id" :value="property.id">
                        {{ property.name }}
                        </option>
                    </select>
                    
                </div>
            </div> -->
           
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="campaign_id" class="form-label">Campaign Id</label>
                    <input type="number" class="form-control" id="campaign_id" v-model="campaign.campaign_id" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="donor_id" class="form-label">Donor Id</label>
                    <input type="text" class="form-control" id="donor_id" v-model="campaign.donor_id" required>
                </div>
            </div>
             <div class="col-md-4">
                <div class="mb-3">
                    <label for="amount" class="form-label"> Amount</label>
                    <input type="number" class="form-control" id="amount" v-model="campaign.amount" required>
                </div>
            </div>
             <div class="col-md-4">
                <div class="mb-3">
                    <label for="currency" class="form-label"><Cite></Cite>Currency</label>
                    <input type="text" class="form-control" id="currency" v-model="campaign.currency" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="method" class="form-label">Method</label>
                    <select class="form-select" id="method" v-model="campaign.method" required>
                    <option value="available">Available</option>
                    <option value="1">Active</option>
                    <option value="2">Inactive</option>
                    </select>
                </div>
             <div class="col-md-4">
                <div class="mb-3">
                    <label for="transaction_id" class="form-label">transaction_id</label>
                    <input type="number" class="form-control" id="transaction_id" v-model="campaign.transaction_id" required>
                </div>
            </div>
             <div class="mb-3">
                    <label for="status" class="form-label">Status</label>
                    <select class="form-select" id="status" v-model="campaign.status" required>
                    <option value="available">Available</option>
                    <option value="1">Active</option>
                    <option value="2">Inactive</option>
                    </select>
                </div>
             
            </div> 
             <div class="mb-3">
                    <label for="payment_meta" class="form-label">payment_meta</label>
                    <input type="text" class="form-control" id="payment_meta" v-model="campaign.payment_meta" required>
             </div>
             <div class="mb-3">
                    <label for="receipt_id" class="form-label">receipt_id</label>
                    <input type="id" class="form-control" id="receipt_id" v-model="campaign.receipt_id" required>
             </div>
             
             

            <!-- <div class="col-md-4">
                <div class="mb-3">
                    <label for="bedrooms" class="form-label">Bedrooms</label>
                    <input type="number" class="form-control" id="bedrooms" v-model="unit.bedrooms" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="bathrooms" class="form-label">Bathrooms</label>
                    <input type="number" class="form-control" id="bathrooms" v-model="unit.bathrooms" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="rent_amount" class="form-label">Rent Amount</label>
                    <input type="number" class="form-control" id="rent_amount" v-model="unit.rent_amount" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="status" class="form-label">Status</label>
                    <select class="form-select" id="status" v-model="unit.status" required>
                    <option value="available">Available</option>
                    <option value="rented">Rented</option>
                    <option value="maintenance">Maintenance</option>
                    </select>
                </div>
            </div> -->
            <button type="submit" class="btn btn-primary">Add Donation</button>
        </div>
        
        
        </form>
    </div>
</template>

<script>
    import DataService from "../../services/DataService";
    export default {
        name: 'DonationCreate',
        data() {
            return {
                // propertyData:[],
               
       
       
       
        
                campaign: {
                   campaign_id : '',
                    donor_id: '',
                    amount: '',
                     currency: '',
                     method: '',
                     status: 'available',
                    transaction_id: '',
                     payment_meta: '',
                     receipt_id: '',
                    
                }
            };
        },
        props: {
        msg: String
        },methods: {
            addDonation() {
                DataService.AddDonation(this.donation)
                .then(response => {
                    console.log(response.data);
                    alert("Donation added successfully!");
                    this.$router.push({ name: 'donation_list' });
                })
                .catch(e => {
                    console.log(e);
                });
            }
        }, 
    };
</script>