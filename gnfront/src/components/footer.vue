<template>
  <footer class="footer bg-black/80 text-white mt-auto pt-[40px] pr-0 pb-[20px] pl-0 text-md">
    <div class="footer-content md:flex items-center justify-between px-4 py-3 pb-20 ">
            <!-- Logo -->
        <div class="pb-5 px-6 ">
            <h1>
                <router-link to="/">
                    <img src="/img/logo.png" alt="gnMart" class="w-[79px]">
                </router-link>
            </h1>
        </div>

        <div class="footer-section flex-1 pb-5">
            <h2 class="pb-5 text-xl">About Us</h2>
            <p class="text-justify text-sm pr-15 ">
                GN Mart® is a trusted retail brand dedicated 
                to providing quality products and exceptional 
                service to our community.   We take pride in 
                offering a wide range of essentials from everyday 
                household needs to specialty items  all at fair prices

            </p>
        </div>

        <div class="footer-section flex-1  pb-5">
            <h3 class="py-3 text-xl">Quick Links 🔗  </h3>
            <ul class=" py-5 ">
                <li><router-link to="/" class="text-white/80 ">Home</router-link></li>
                <li><router-link to="/about" class="text-white/80 ">About</router-link></li>
                <li><router-link to="/services" class="text-white/80 ">Services</router-link></li>
                <li><router-link to="/contact" class="text-white/80 ">Contact</router-link></li>
            </ul>
        </div>

        <div class="footer-section flex-1 ">
            <h3 class="pb-5 text-xl">Contact Info</h3>
            <p>Email: info@gnMart.com</p>
            <p>Phone: +1 (555) 123-4567</p>
        </div>

    </div>

    <div class="footer-bottom border-t border-blue-100 p-2  focus:outline-none focus:ring-1 focus:ring-purple-500 focus:border-purple-500">
      <p class="text-center text-white/80  md:text-md  font-semibold" >&copy; {{ currentYear }} Gn Mart&REG; LTD. All rights reserved.</p>
    </div>

    <button 
        onclick="window.scrollTo({top: 0, behavior: 'smooth'})" 
        class="fixed bottom-5 right-5 bg-blue-600 text-white cursor-pointer p-3 rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-gray-400"
        >
        &uarr;
    </button>


  </footer>
</template>

<script>
export default {
  name: 'Footer',
  computed: {
    currentYear() {
      return new Date().getFullYear();
    }
  }
}
</script>