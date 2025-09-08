<template>
    <main class="font-mono ">
        <section class="bg-white/75 py-25 p-10 ">
            <div class="grid md:grid-cols-2 gap-20">
                <div class="">
                    <h1 class="text-xl font-bold ">Gn Mart® Retail for a Growing Community</h1>

                    <p class="py-10 text-md">Gn Mart brings everyday essentials and local 
                        favorites together in one trustworthy place, 
                        championing small suppliers and making shopping 
                        personal, affordable, and community-driven.
                    </p>

                    <button class="btn hover:bg-blue-400 hover:text-white   " > 
                        <router-link to="/register">
                            Get Started
                        </router-link>
                    </button>
                
                </div>

                

                <div class="shadow-lg ">
                    <figure >
                        <img src="/img/mike.jpg" alt="OPENNOW" srcset="" class="w-full">
                    </figure>
                </div>
            </div>
        </section>

        <!-- This is a short about sectiob -->

        <section class="bg-zinc-100 py-10 p-10 text-black/75">
             <h1 class="text-center lg:text-3xl text-xl font-bold mb-3">About Us</h1>
            <div class="grid md:grid-cols-2">
                <div class="">
                    <span class="text-md lg:text-lg">
                        Gn Mart® is a retail brand built on the belief 
                        that community comes first. We are dedicated 
                        to serving people with quality products, 
                        fair prices, and a shopping experience that 
                        feels both personal and reliable. Our mission 
                        goes beyond retail — we aim to empower local 
                        suppliers, create opportunities for growth, 
                        and bring value to every household we reach.
                    </span>

                   <button class="btn block mb-15 hover:bg-gray-400 hover:text-white ">
                    <router-link to="/about" >Learn More</router-link>
                   </button>

                </div>
                <div>
                    <figure>
                        <img src="/img/about.png" alt="" class="w-full">
                    </figure>
                </div>
            </div>
        </section> 

        <!-- why Choose us? -->

        <section class="py-10 p-10">
            <h1 class="text-center md:text-2xl text-xl font-bold mb-3">Why Choose Us</h1>
            
            <div class="">

                <div class="grid md:grid-cols-2 gap-15 ">
                    <div class="card">
                        Community First
                        <span class="text-sm  block text-gray-500">
                            Shopping that supports and connects people.
                        </span>
                    </div>
                    <div class="card">
                       Trusted Quality
                        <span class="text-sm  block text-gray-500">
                           Products you can count on every day.
                        </span>
                    </div>
                    <div class="card">
                        Fair Prices
                        <span class="text-sm  block text-gray-500">
                            Affordable options for every household.
                        </span>
                    </div>
                    <div class="card">
                        Easy Access
                        <span class="text-sm block text-gray-500">
                           Simple, convenient shopping for all.
                        </span>
                    </div>
                      
                </div>
            </div>
        </section> 


        <!-- section services -->

        <section class="bg-gray-200 py-20 p-10 ">
            <h1 class="text-center text-black/60 font-bold lg:text-3xl text-xl ">Our Services</h1>
            
            <div class="grid md:grid-cols-2 mt-8 lg:grid-cols-3 gap-10">

                <div class="card">
                    <h1 class="card-title">Retail Solutions
                        <svg class="inline-block" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000">
                            <path d="M240-80q-33 0-56.5-23.5T160-160v-480q0-33 23.5-56.5T240-720h80q0-66 47-113t113-47q66 0 113 47t47 113h80q33 0 56.5 23.5T800-640v480q0 33-23.5 56.5T720-80H240Zm0-80h480v-480h-80v80q0 17-11.5 28.5T600-520q-17 0-28.5-11.5T560-560v-80H400v80q0 17-11.5 28.5T360-520q-17 0-28.5-11.5T320-560v-80h-80v480Zm160-560h160q0-33-23.5-56.5T480-800q-33 0-56.5 23.5T400-720ZM240-160v-480 480Z"/>
                        </svg> 
                    </h1>
                    <p class="card-text">
                        Gn Mart® provides a wide selection of everyday 
                        essentials, groceries, and household items, 
                        carefully sourced to ensure both quality and
                        affordability. Our retail service is designed
                        to make shopping convenient, reliable, and accessible 
                        for families and individuals within the community.
                    </p>
                </div>

                <div class="card">
                    <h1 class="card-title">Wholesale Distribution
                        <svg class="inline-block w-5" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000">
                            <path d="M200-640v440h560v-440H640v320l-160-80-160 80v-320H200Zm0 520q-33 0-56.5-23.5T120-200v-499q0-14 4.5-27t13.5-24l50-61q11-14 27.5-21.5T250-840h460q18 0 34.5 7.5T772-811l50 61q9 11 13.5 24t4.5 27v499q0 33-23.5 56.5T760-120H200Zm16-600h528l-34-40H250l-34 40Zm184 80v190l80-40 80 40v-190H400Zm-200 0h560-560Z"/>
                        </svg>
                    </h1>
                    <p class="card-text">
                        We offer flexible bulk purchasing options to businesses, 
                        retailers, and community organizations. Our wholesale 
                        services are tailored to help partners reduce costs, streamline supply, 
                        and maintain consistent access to the products they need.
                    </p>
                </div>

                <div class="card">
                    <h1 class="card-title">Supplier Partnerships
                        <svg class="inline-block w-5" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000">
                            <path d="M480-600 340-740l140-140 140 140-140 140ZM40-160v-160q0-34 23.5-57t56.5-23h131q20 0 38 10t29 27q29 39 71.5 61t90.5 22q49 0 91.5-22t70.5-61q13-17 30.5-27t36.5-10h131q34 0 57 23t23 57v160H640v-91q-35 25-75.5 38T480-200q-43 0-84-13.5T320-252v92H40Zm120-280q-50 0-85-35t-35-85q0-51 35-85.5t85-34.5q51 0 85.5 34.5T280-560q0 50-34.5 85T160-440Zm640 0q-50 0-85-35t-35-85q0-51 35-85.5t85-34.5q51 0 85.5 34.5T920-560q0 50-34.5 85T800-440Z"/>
                        </svg>
                    </h1>
                    <p class="card-text">
                        Gn Mart® is committed to supporting local producers, 
                        farmers, and small-scale suppliers. Through our supplier 
                        partnership programs, we create opportunities for growth, 
                        market visibility, and help strengthen local economic development.
                    </p>
                </div>

                <div class="card">
                    <h1 class="card-title">Customer Care
                        <svg class="inline-block w-5"  xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000">
                            <path d="M480-40v-80h280v-40H600v-320h160v-40q0-116-82-198t-198-82q-116 0-198 82t-82 198v40h160v320H200q-33 0-56.5-23.5T120-240v-280q0-74 28.5-139.5T226-774q49-49 114.5-77.5T480-880q74 0 139.5 28.5T734-774q49 49 77.5 114.5T840-520v400q0 33-23.5 56.5T760-40H480ZM200-240h80v-160h-80v160Zm480 0h80v-160h-80v160ZM200-400h80-80Zm480 0h80-80Z"/>
                        </svg>
                    </h1>
                    <p class="card-text">
                        Our customers are at the heart of everything we do. 
                        With a dedicated customer support team, Gn Mart® 
                        ensures a smooth, stress-free shopping experience, 
                        backed by prompt assistance, transparency,
                        and service you can trust.
                    </p>
                </div>

                <div class="card">
                    <h1 class="card-title">Community Engagement
                        <svg class="inline-block w-5" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000">
                            <path d="M40-160v-112q0-34 17.5-62.5T104-378q62-31 126-46.5T360-440q66 0 130 15.5T616-378q29 15 46.5 43.5T680-272v112H40Zm720 0v-120q0-44-24.5-84.5T666-434q51 6 96 20.5t84 35.5q36 20 55 44.5t19 53.5v120H760ZM360-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47Zm400-160q0 66-47 113t-113 47q-11 0-28-2.5t-28-5.5q27-32 41.5-71t14.5-81q0-42-14.5-81T544-792q14-5 28-6.5t28-1.5q66 0 113 47t47 113ZM120-240h480v-32q0-11-5.5-20T580-306q-54-27-109-40.5T360-360q-56 0-111 13.5T140-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T440-640q0-33-23.5-56.5T360-720q-33 0-56.5 23.5T280-640q0 33 23.5 56.5T360-560Zm0 320Zm0-400Z"/>
                        </svg>
                    </h1>
                    <p class="card-text">
                        We believe retail should be more than transactions. 
                        Through community initiatives, outreach programs, 
                        and local collaborations, Gn Mart® actively invests 
                        in the growth and wellbeing of the neighborhoods we serve.
                    </p>
                </div>

            </div>

        </section>

        <!-- reviews -->

        <section>

        </section>

        <!-- contact sections -->

        <section class="py-15 p-10 " >
            <h1 class="text-center font-bold mb-5 lg:text-3xl text-xl">Contact</h1>
            <div class="flex justify-center items-center ">
                <form action="" class="shadow-md p-15 bg-black/10" >
                    <input type="text" placeholder="Enter your name" class="block p-5" required>
                    <input type="text" placeholder="Enter your email" class="block p-5" required>
                    <textarea name="message" id="" required
                        class="block w-full p-5">
                    </textarea>
                    <button type="submit" class="btn text-center hover:bg-blue-400 hover:text-white focus:border-gray-600  focus:outline-none focus:ring-1 focus:bg-blue-300">Send Message</button>
                </form>

               
            </div>
        </section>

    </main>
</template>


