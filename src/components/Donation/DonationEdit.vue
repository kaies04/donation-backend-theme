<template>
    <div class="container mt-5">
        <h2>Update Donation</h2>
        <form @submit.prevent="UpdateDonation">
        <div class="row">
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="campaign_id" class="form-label">Campaign Id</label>
                    <select class="form-control" id="campaign_id" v-model="donation.campaign_id" required>
                        <option v-for="camp in campaignData" :key="camp.id" :value="camp.id">{{ camp.title }}</option>
                    </select>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="donor_id" class="form-label">Donor Id</label>
                    <input type="text" class="form-control" id="donor_id" v-model="donation.donor_id" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="amount" class="form-label"> Amount</label>
                    <input type="number" class="form-control" id="amount" v-model="donation.amount" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="currency" class="form-label">Currency</label>
                    <select id="currency" class="form-control" v-model="donation.currency" required>
                        <option value="">Select Currency</option>
                        <option value="USD">USD</option>
                        <option value="BDT">BDT</option>
                        <option value="EUR">EUR</option>
                    </select>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="method" class="form-label">Method</label>
                    <select id="method" class="form-control" v-model="donation.method" required>
                        <option value="">Select Method</option>
                        <option value="card">Credit/Debit Card</option>
                        <option value="bank">Bank Transfer</option>
                        <option value="mobile">Mobile Banking</option>
                        <option value="cash">Cash</option>
                    </select>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="transaction_id" class="form-label">transaction_id</label>
                    <input type="text" class="form-control" id="transaction_id" v-model="donation.transaction_id" required>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="status" class="form-label">Status</label>
                    <select class="form-control" id="status" v-model="donation.status" required>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="refunded">Refunded</option>
                    </select>
                </div>
            </div> 
        </div> 
             
           
            <button type="submit" @click="UpdateDonation" class="btn btn-primary">Edit Donation</button>
        </form>
    </div>
</template>

<script>
    import DataService from "../../services/DataService";
    export default {
        name: 'DonationEdit',
        data() {
            return {
                campaignData:[],
                donation: {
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
        },
        methods: {
            loadCampaingn() {
                DataService.CampaignList()
                .then(res => {
                    this.campaignData = res.data;
                })
                .catch(e => console.error(e));
            },
            getDonation(id) {
                DataService.SingleDonation(id)
                .then(response => {
                    if(response.data) this.donation = response.data;
                    else alert(response.data.error || 'Failed to load donation');
                })
                .catch(e => console.log(e));
            },
            UpdateDonation() {
                const id = this.$route.params.id;

                // update
                DataService.UpdateDonation(id, this.donation)
                .then(response => {
                    console.log(response.data);
                    this.$router.push({ name: 'donation' });
                })
                .catch(e => console.log(e));
            }
        },
        mounted() {
            this.loadCampaingn();
            const id = this.$route.params.id;
            if (id) this.getDonation(id);
        }
    }
</script>