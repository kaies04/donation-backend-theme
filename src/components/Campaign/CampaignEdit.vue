<template>
    <div class="container mt-5">
        <h2>Update Campaign</h2>
        <form @submit.prevent="updateCampaign">
        <div class="row">
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="org_id" class="form-label">Organization</label>
                    <select class="form-control" id="org_id" v-model="campaign.org_id" required>
                        <option value="" selected>Select Organization</option>
                        <option v-for="organization in OrganizationData" :key="organization.id" :value="organization.id">
                        {{ organization.name }}
                        </option>
                    </select>
                </div>
            </div>
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="title" class="form-label">Title</label>
                    <input type="text" class="form-control" id="title" v-model="campaign.title" required>
                </div>
            </div>
             <div class="col-md-4">
                <div class="mb-3">
                    <label for="goal_amount" class="form-label">Goal Amount</label>
                    <input type="number" class="form-control" id="goal_amount" v-model="campaign.goal_amount" required>
                </div>
            </div>
             <div class="col-md-4">
                <div class="mb-3">
                    <label for="start_date" class="form-label">Start Date</label>
                    <input type="date" class="form-control" id="start_date" v-model="campaign.start_date" required>
                </div>
            </div>
             <div class="col-md-4">
                <div class="mb-3">
                    <label for="end_date" class="form-label">End Date</label>
                    <input type="date" class="form-control" id="end_date" v-model="campaign.end_date" required>
                </div>
            </div>
             <div class="col-md-4">
                <div class="mb-3">
                    <label for="status" class="form-label">Status</label>
                    <select class="form-control" id="status" v-model="campaign.status" required>
                    <option value="1">Active</option>
                    <option value="2">Inactive</option>
                    </select>
                </div>
            </div> 
            <div class="col-md-4">
                <div class="mb-3">
                    <label for="image" class="form-label">Image</label>
                    <input type="file" class="form-control" id="image" >
                </div>
            </div>
            <div class="col-md-8">
                <div class="mb-3">
                    <label for="description" class="form-label">Description</label>
                    <textarea class="form-control" id="description" v-model="campaign.description" required></textarea>
                </div>
            </div>
           
            <button type="submit" @click="UpdateCampaign" class="btn btn-primary">Edit Campaign</button>
        </div>
        </form>
    </div>
</template>

<script>
    import DataService from "../../services/DataService";
    export default {
        name: 'CampaignEdit',
        data() {
            return {
                OrganizationData:[],
                campaign: {
                     org_id: '',
                     title: '',
                     goal_amount: '',
                     start_date: '',
                     end_date: '',
                     status: '',
                        image: '',
                        description: ''
                }
            };
        },
        props: {
        msg: String
        },
        methods: {
            OrganizationList() {
                DataService.OrganizationList()
                .then(response => {
                    if(response.data)
                    this.OrganizationData= response.data;
                    else
                    alert(response.data.error)
                })
                .catch(e => {
                    console.log(e);
                });
            },
            getCampaign(id) {
                DataService.SingleCampaign(id)
                .then(response => {
                    if(response.data) this.campaign = response.data;
                    else alert(response.data.error || 'Failed to load unit');
                })
                .catch(e => console.log(e));
            },
            UpdateCampaign() {
                const id = this.$route.params.id;
                let formData = new FormData();
                formData.append('org_id', this.campaign.org_id);
                formData.append('title', this.campaign.title);
                formData.append('goal_amount', this.campaign.goal_amount);
                formData.append('start_date', this.campaign.start_date);
                formData.append('end_date', this.campaign.end_date);
                formData.append('status', this.campaign.status);
                let fileInput = document.getElementById('image');
                if (fileInput.files.length > 0) {
                    formData.append('image', fileInput.files[0]);
                }
                formData.append('description', this.campaign.description);
                formData.append('_method', 'PUT');

                // update
                DataService.UpdateCampaign(id, formData)
                .then(response => {
                    console.log(response.data);
                    alert('Campaign updated successfully!');
                    this.$router.push({ name: 'campaign' });
                })
                .catch(e => console.log(e));
            }
        },
        mounted() {
            this.OrganizationList();
            const id = this.$route.params.id;
            if (id) this.getCampaign(id);
        }
    }
</script>