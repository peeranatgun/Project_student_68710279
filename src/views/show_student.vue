<template lang="">
  <div class="container my-5">
    <table class="table table-striped-columns">
      <thead>
        <tr class="table table-dark table-striped">
          <th>รหัส</th>
          <th>ชื่อ</th>
          <th>นามสกุล</th>
          <th>เบอร์โทรศัพท์</th>
          <th>Email</th>
          <th>คณะ</th>

        </tr>
      </thead>

      <tbody>
        <tr v-for="item in students" :key="item.student_id">
          <td>{{ item.student_id }}</td>
          <td>{{ item.first_name }}</td>
          <td>{{ item.last_name }}</td>
          <td>{{ item.phone }}</td>
          <td>{{ item.email }}</td>
          <td>{{ item.faculty }}</td>

        </tr>
      </tbody>
    </table>
  </div>
</template>
<script setup>
import { ref, onMounted } from "vue";

const students = ref([]);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const res = await fetch("http://localhost/project_student_68710279/php.api/show_student.php");
    students.value = await res.json();
    //products.value = data.products;
  } catch (err) {
    error.value = "โหลดข้อมูลไม่สำเร็จ";
  } finally {
    loading.value = false;
  }
});
</script>
