<template>
    <section class="p-10 flex bg-blue-100 justify-center items-center " >
        <form action="" class="shadow-md p-15  bg-black/10" @submit.prevent="register" >
            <h1 class="text-center font-bold mb-5 lg:text-3xl text-xl">Contact</h1>
            <input 
            type="text"
            id="name"
            v-model="name"
            placeholder="Enter your name" class="block p-5 mb-2" required>

            <input 
            type="email"
            id="email"
            v-model="email" 
            placeholder="Enter your email" class="block p-5 mb-2 " required>
            <button 
                type="submit" 
                class="btn text-center mb-10 hover:bg-blue-400 hover:text-white
                focus:border-gray-600  focus:outline-none focus:ring-1 focus:bg-blue-300">
                <span v-if="loading">Registering....</span>
                <span>Register</span>
            </button>
            
            <p>
                Already have an accout?
                <router-link to="" 
                    class="underline text-lg font-medium text-blue-600 "
                    > Login
                </router-link>
            </p>

        </form>
    </section>

</template>


<script>
    import axios from 'axios';
import { ref } from 'vue';

    export default{
        data(){
            return {
                name: '',
                email: '',
                error: '',
                loading: false
            }
        },

        methods: {
            async register(){
                this.loading = true;
                this.error = '';

                try {
                    const res = await axios.post('https://localhost:5000/api/v1/users', 
                    {
                        name: this.name,
                        email: this.email,
                        password: this.password  
                    })
                    if (response.data.token) {
                        localStorage.setItem('token', response.data.token);
                    }

                    
                } catch (err) {
                    if (err.response && err.response.data) {
                    this.error = err.response.data.error || err.response.data.message;
                    } else {
                    // if no response (like network problem)
                    this.error = 'Something went wrong. Please try again.';
                    }
                } finally {
                    // turn off loading
                    this.loading = false;
                }   
                
            }
        },
    }
</script>