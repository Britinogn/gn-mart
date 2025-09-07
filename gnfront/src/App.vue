<template>
    <navbar/>
    
    <router-view></router-view>

    <Footer />
</template>

<script>
    import navbar from './components/navbar.vue'
    import Footer from './components/footer.vue'

    export default{
        components:{
            navbar,
            Footer,
        }
    }

</script>