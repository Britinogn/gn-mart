import { createRouter, createWebHistory } from "vue-router";

//Import all pages from view folder

import Home from '../views/index.vue'
import About from '../views/about.vue'
import Feature from '../views/features.vue'
import Service from '../views/services.vue'
import Price from '../views/price.vue'
import Review from '../views/reviews.vue'
import Contact from '../views/contact.vue'
import Register from '../views/register.vue'

//define the routes

const routes = [

    {
        path: '/',
        name: 'Home',
        component: Home
    },

    {
        path: '/about',
        name: 'About',
        component:About
    },

    {
        path: '/features',
        name: 'Feature',
        component:Feature
    },

    {
        path: '/services',
        name: 'Service',
        component:Service
    },

    {
        path: '/price',
        name: 'Price',
        component:Price
    },

    {
        path: '/reviews',
        name: 'Review',
        component:Review
    },

    {
        path: '/contact',
        name: 'Contact',
        component:Contact
    },
    
    {
        path: '/register',
        name: 'Register',
        component:Register
    },
]


// register the routes

const router = createRouter({
    history: createWebHistory(),
    routes
});


export default router ;