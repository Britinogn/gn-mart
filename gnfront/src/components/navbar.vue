<template>
    <section class="relative w-full bg-black/35 ">
        <div class="flex items-center justify-between px-4 py-3">
            <!-- Logo -->
            <div>
                <h1>
                    <router-link to="/">
                        <img src="/img/logo1.png" alt="gnMart" class="w-[79px]">
                    </router-link>
                </h1>
            </div>

            <!-- Desktop Navigation -->
            <div class="hidden md:block">
                <ul class="flex gap-6">
                    <li><router-link to="/" class="text-white text-lg lg:text-xl font-medium hover:text-gray-700">Home</router-link></li>
                    <li><router-link to="/about" class="text-white text-lg lg:text-xl hover:text-gray-700">About</router-link></li>
                    <li><router-link to="/features" class="text-white text-lg lg:text-xl font-medium hover:text-gray-700">Features</router-link></li>
                    <li><router-link to="/services" class="text-white text-lg lg:text-xl font-medium hover:text-gray-700">Services</router-link></li>
                    <li><router-link to="/price" class="text-white text-lg lg:text-xl font-medium hover:text-gray-700">Price</router-link></li>
                    <li><router-link to="/reviews" class="text-white text-lg lg:text-xl font-medium hover:text-gray-700">Reviews</router-link></li>
                    <li><router-link to="/contact" class="text-white text-lg lg:text-xl font-medium hover:text-gray-700">Contact</router-link></li>
                </ul>
            </div>

            <!-- Menu Button -->
            <button @click="toggleMenu" class="text-blue-700 px-4 p-2 cursor-pointer ">
                <svg class="w-6 h-6 " fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path v-if="!isOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                    <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
            </button>
        </div>

        <!-- Overlay -->
        <div v-if="isOpen" @click="closeMenu" class="fixed inset-0 bg-black/50 z-40"></div>

        <!-- Side Panel -->
        <div class="fixed top-0 right-0 h-screen w-80 bg-white z-50 transform transition-transform duration-300"
             :class="isOpen ? 'translate-x-0' : 'translate-x-full'">
            
            <!-- Header -->
            <div class="flex justify-between items-center p-6 border-b">
                <h3 class="text-xl font-bold">Menu</h3>
                <button @click="closeMenu" class="p-2 cursor-pointer">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>

            <!-- Scrollable Content -->
            <div class="overflow-y-auto h-full pb-32">
                <nav class="p-6">
                    <ul class="space-y-4">
                        <li><router-link to="/" @click="closeMenu" class="block py-2 text-gray-700 hover:text-blue-600">Home</router-link></li>
                        <li><router-link to="/about" @click="closeMenu" class="block py-2 text-gray-700 hover:text-blue-600">About</router-link></li>
                        <li><router-link to="/features" @click="closeMenu" class="block py-2 text-gray-700 hover:text-blue-600">Features</router-link></li>
                        <li><router-link to="/services" @click="closeMenu" class="block py-2 text-gray-700 hover:text-blue-600">Services</router-link></li>
                        <li><router-link to="/price" @click="closeMenu" class="block py-2 text-gray-700 hover:text-blue-600">Price</router-link></li>
                        <li><router-link to="/reviews" @click="closeMenu" class="block py-2 text-gray-700 hover:text-blue-600">Reviews</router-link></li>
                        <li><router-link to="/contact" @click="closeMenu" class="block py-2 text-gray-700 hover:text-blue-600">Contact</router-link></li>
                        <li><router-link to="/blog" @click="closeMenu" class="block py-2 text-gray-700 hover:text-blue-600">Blog</router-link></li>
                        <li><router-link to="/portfolio" @click="closeMenu" class="block py-2 text-gray-700 hover:text-blue-600">Portfolio</router-link></li>
                        <!-- <li><router-link to="/team" @click="closeMenu" class="block py-2 text-gray-700 hover:text-blue-600">Team</router-link></li> -->
                        <!-- <li><router-link to="/careers" @click="closeMenu" class="block py-2 text-gray-700 hover:text-blue-600">Careers</router-link></li> -->
                        <!-- <li><router-link to="/faq" @click="closeMenu" class="block py-2 text-gray-700 hover:text-blue-600">FAQ</router-link></li> -->
                        <!-- <li><router-link to="/support" @click="closeMenu" class="block py-2 text-gray-700 hover:text-blue-600">Support</router-link></li> -->
                    </ul>
                </nav>
            </div>

            <!-- Auth Buttons - Fixed at bottom -->
            <div class="absolute bottom-0 left-0 right-0 p-6 bg-white border-t space-y-3">
                <router-link to="/login" @click="closeMenu" 
                    class="block w-full py-3 text-center text-white bg-blue-600 rounded-lg">
                    Login
                </router-link>
                <router-link to="/register" @click="closeMenu" 
                    class="block w-full py-3 text-center text-blue-600 border border-blue-600 rounded-lg">
                    Register
                </router-link>
            </div>
        </div>
    </section>
</template>

<script>
export default {
    data() {
        return {
            isOpen: false
        }
    },
    methods: {
        toggleMenu() {
            this.isOpen = !this.isOpen
        },
        closeMenu() {
            this.isOpen = false
        }
    }
}
</script>


