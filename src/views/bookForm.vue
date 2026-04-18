<script setup>
    import { ref,onMounted } from 'vue';
    import api from '@/services/api';
    import { useRouter,useRoute } from 'vue-router';

    const route = useRoute()
    const router = useRouter()
    const error = ref({})
    //kiểm tra edit hay thêm mới
    const isEdit = route.params.id

    const book = ref({
        title: '',
        author:'',
        year: '',
        cover:''
    })

    const fetchBook = async () => {
    try {
        const res = await api.get(`/books/${isEdit}`)
        book.value = res.data
    } catch (error) {
        console.log(error)
    }
}

//xử lý submit
const submit = async()=>{
    if(!validate()){
        return
    }
    if(isEdit){
        await api.put(`/books/${isEdit}`,book.value)
    }else{
        await api.post(`/books`,book.value)
    }
    router.push({name:'books'})
}

const validate =()=>{
    error.value={}
    if(!book.value.title || typeof book.value.title!="string"){
        error.value.title="tiêu đề phải là chuỗi"
    }
    if(!book.value.author || typeof book.value.author!="string"){
        error.value.author="Tác giả phải là chuỗi"
    }
    if(!book.value.year || Number.isInteger(Number(book.value.year))){
        error.value.year="Năm xuất bản phải là số nguyên"
    }
    const imgPattern = /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))$/
    if(!book.value.cover || !imgPattern.test(book.value.cover)){
        error.value.cover="Link ảnh không hợp lệ"
    }

    return Object.keys(error.value).length===0
}
onMounted(()=>{
    if(isEdit){
        fetchBook()
    }
})
</script>
<template>
    <h1>{{ isEdit ? 'Sửa' : 'Thêm' }} Sách</h1>
    <input v-model="book.title" type="text" name="" id="" placeholder="title"><br>
    <p>{{ error.title }}</p>
    <input v-model="book.author" type="text" name="" id="" placeholder="author"><br>
    <p>{{ error.author }}</p>
    <input v-model="book.year" type="text" name="" id="" placeholder="year"><br>
    <p>{{ error.year }}</p>
    <input v-model="book.cover" type="text" name="" id="" placeholder="Cover"><br>
    <p>{{ error.cover }}</p>
    <button @click="submit">Lưu</button>
</template>
<style scoped></style>