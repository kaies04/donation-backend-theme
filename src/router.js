
import { createRouter, createWebHistory } from "vue-router";
import Register from "./components/Register.vue";
const routes=[
    {
    path: "/",
    alias: "/login",
    name: "login",
    component: () => import("./components/Login")
  },
   {
    path: "/register",
    alias: "/register",
    name: "/register",
    component: Register,
    meta:{layout:'auth'}

  },
    {
        path:'/dashboard',
        alias:'/dashboard',
        name:'dashboard',
        component:()=> import("./components/Dashboard.vue")
    },
    //organization route
    {
      path:"/org",
      name:"org",
      component:()=>import("./components/Organization/OrganizationList")
    },
    {
      path:"/add_organization",
      name:"add_organization",
      component:()=>import('./components/Organization/OrganizationCreate'),
    },
    {
      path:"/organization/edit/:id",
      name:"edit_organization",
      component:()=>import('./components/Organization/OrganizationEdit'),
      props:true,
    },
    //donation
    {
      path:"/donation",
      name:"donation",
      component:()=>import('./components/Donation/DonationList')
    },
    {
      path:"/add_donation",
      name:"add_donation",
      component:()=>import('./components/Donation/DonationCreate'),
    },
    {
      path:"/donation/edit/:id",
      name:"edit_donation",
      component:()=>import('./components/Donation/DonationEdit'),
       props:true,
    },
    //donor
     {
      path:"/donor",
      name:"donor",
      component:()=>import('./components/Donor/DonorList')
    },
    {
      path:"/add_donor",
      name:"add_donor",
      component:()=>import('./components/Donor/DonorCreate'),
    },
    {
      path:"/edit_donor/:id",
      name:"edit_donor",
      component:()=>import('./components/Donor/DonorEdit'),
       props:true,
    },
    //campaign
     {
      path:"/campaign",
      name:"campaign",
      component:()=>import('./components/Campaign/CampaignList')
    },
     {
      path:"/add_campaign",
      name:"add_campaign",
      component:()=>import('./components/Campaign/CampaignCreate'),
    },
     {
      path:"/campaign/edit/:id",
      name:"edit_campaign",
      component:()=>import('./components/Campaign/CampaignEdit'),
       props:true,
    },
    
]
const router =createRouter({
    history:createWebHistory(),
    routes,
});

export default router;