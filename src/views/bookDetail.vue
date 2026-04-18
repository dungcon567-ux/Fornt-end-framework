<script setup>
import { ref, onMounted } from 'vue';
import api from '@/services/api';
import { useRoute } from 'vue-router';

const route = useRoute()
const book = ref(null)

const fetchBook = async () => {
    try {
        const res = await api.get(`/books/${route.params.id}`)
        book.value = res.data
    } catch (error) {
        console.log(error)
    }
}
onMounted(fetchBook)
</script>
<template>
    <h1>Chi tiết Sách</h1>
    <ul v-if="book">
        <li scope="row">{{ book.id }}</li>
        <li>{{ book.title }}</li>
        <li>{{ book.author }}</li>
        <li>{{ book.year }}</li>
        <li>
            <img :src="book.cover" alt="">
        </li>
    </ul>
</template>
<style scoped></style>