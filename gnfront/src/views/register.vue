<template>
    <section class="p-10 flex justify-center items-center " >

        <div class="">
            <h1 class="text-center font-bold mb-5 lg:text-3xl text-xl">Contact</h1>
            <form action="" class="shadow-md p-15  bg-black/10" @submit.prevent="register" >
                <input type="text" placeholder="Enter your name" class="block p-5 mb-2" required>
                <input type="text" placeholder="Enter your email" class="block p-5 mb-2 " required>
                <textarea name="message" id="" required
                    class="block p-5 w-full mb-2">
                </textarea>
                <button type="submit" class="btn text-center mb-10 hover:bg-blue-400 hover:text-white focus:border-gray-600  focus:outline-none focus:ring-1 focus:bg-blue-300">Send Message</button>
                
                <p>
                    Already have an accout?
                    <router-link to="" 
                        class="underline text-lg font-medium text-blue-600 "
                        > Login
                    </router-link>
                </p>
            </form>

          
        </div>
    </section>

</template>


<script>

</script>