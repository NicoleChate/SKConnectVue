<template>
  <div>
    <h2>Edit Event</h2>
    <form @submit.prevent="updateEvent">
      <input v-model="event.title" placeholder="Title" class="form-control mb-2">
      <textarea v-model="event.description" placeholder="Description" class="form-control mb-2"></textarea>
      <input v-model="event.date" placeholder="Date (YYYY-MM-DD)" class="form-control mb-2">
      <input v-model="event.time" placeholder="Time (HH:MM)" class="form-control mb-2">

      <input type="file" @change="handleFile" class="form-control mb-2" />
      <img v-if="event.image" :src="event.image" alt="Preview" class="img-thumbnail mb-2" style="max-width:200px;">

      <button class="btn btn-success">Update Event</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const index = Number(route.params.id);

const events = JSON.parse(localStorage.getItem("events") || "[]");
const event = ref({ ...events[index] });

const handleFile = (eventFile) => {
  const file = eventFile.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => event.value.image = reader.result;
  reader.readAsDataURL(file);
};

const updateEvent = () => {
  events[index] = event.value;
  localStorage.setItem("events", JSON.stringify(events));
  router.push("/events");
};
</script>
