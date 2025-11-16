<template>
  <div>
    <h2>Add New Event</h2>
    <form @submit.prevent="submitForm">
      <input v-model="form.title" placeholder="Title" class="form-control mb-2" required>
      <textarea v-model="form.description" placeholder="Description" class="form-control mb-2" required></textarea>
      <input v-model="form.date" placeholder="Date (YYYY-MM-DD)" class="form-control mb-2" required>
      <input v-model="form.time" placeholder="Time (HH:MM)" class="form-control mb-2" required>

      <input type="file" @change="handleFile" class="form-control mb-2" />
      <img v-if="form.image" :src="form.image" alt="Preview" class="img-thumbnail mb-2" style="max-width:200px;">

      <button class="btn btn-primary mt-2"> + Add Event</button>
    </form>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const form = reactive({ title: "", description: "", date: "", time: "", image: "" });

const handleFile = (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => form.image = reader.result;
  reader.readAsDataURL(file);
};

const submitForm = () => {
  const events = JSON.parse(localStorage.getItem("events") || "[]");
  events.push({ id: Date.now().toString(), ...form });
  localStorage.setItem("events", JSON.stringify(events));
  router.push("/events");
};
</script>
