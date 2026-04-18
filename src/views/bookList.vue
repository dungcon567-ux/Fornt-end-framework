<script setup>
    import { ref,onMounted } from 'vue';
    import api from '@/services/api';
    import { useRouter } from 'vue-router';

    const router = useRouter()
    const books = ref ([])
    const fetchBooks = async()=>{
        try {
            const res = await api.get('/books')
            books.value= res.data
        } catch (error) {
            console.log(error)
        }
    }

    // xem chi tiết
     const goDetail = (id)=>{
        router.push(`/books/${id}`)
     }
     const goEdit = (id)=>{
        router.push(`/edit/${id}`)
     }
     const removeBook = async (id)=>{
        try {
            await api.delete(`/books/${id}`)
            fetchBooks()
        } catch (error) {
            console.log(error)
        }
     }
    onMounted(fetchBooks)
</script>
<template>
    <h1>Danh Sách Sách</h1>
    <button class="btn btn-primary" @click="router.push('/add')">Thêm Sách</button>
    <table class="table">
        <thead>
            <tr>
                <th scope="col">ID</th>
                <th scope="col">Title</th>
                <th scope="col">Author</th>
                <th scope="col">Year</th>
                <th scope="col">Cover</th>
                <th scope="col">Action</th>
                
            </tr>
        </thead>
        <tbody>
        <tr v-for="book in books" :key="book.id">
            <th scope="row">{{ book.id }}</th>
            <td >{{ book.title }}</td>
            <td>{{ book.author }}</td>
            <td>{{ book.year }}</td>
            <td>
                <img :src="book.cover" alt="">
            </td>
            <td>
                <button @click="goDetail(book.id)" class="btn btn-success">Xem</button>
                <button @click="goEdit(book.id)" class="btn btn-warning">Sửa</button>
                <button @click="removeBook(book.id)" class="btn btn-danger">Xóa</button>
            </td>
        </tr>
    </tbody>
    </table>
    
</template>
<style scoped></style>