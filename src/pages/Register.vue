<template>
  <div class="container mt-4">
    <h2>Register for Event</h2>

    <form @submit.prevent="submitForm">
      <input v-model="form.name" placeholder="Full Name" class="form-control mb-2" required />
      <input v-model="form.email" type="email" placeholder="Email" class="form-control mb-2" required />
      <select v-model="form.eventId" class="form-control mb-2" required>
        <option disabled value="">Select Event</option>
        <option v-for="event in events" :key="event.id" :value="event.id">{{ event.title }}</option>
      </select>
      <button class="btn btn-primary mt-2">Register</button>
    </form>

    <p v-if="successMessage" class="text-success mt-2">{{ successMessage }}</p>

    <!-- Display registered users -->
    <div v-if="registrations.length" class="mt-4">
      <h4>Registered Participants:</h4>
      <ul class="list-group">
        <li class="list-group-item" v-for="reg in registrations" :key="reg.id">
          {{ reg.name }} — {{ getEventTitle(reg.eventId) }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from "vue";

const form = reactive({ name: "", email: "", eventId: "" });
const successMessage = ref("");
const events = ref([]);
const registrations = ref([]);

// Load events and registrations from localStorage
onMounted(() => {
  events.value = JSON.parse(localStorage.getItem("events") || "[]");
  registrations.value = JSON.parse(localStorage.getItem("registrations") || "[]");
});

const submitForm = () => {
  // Save the registration
  const newReg = { id: Date.now().toString(), ...form };
  registrations.value.push(newReg);
  localStorage.setItem("registrations", JSON.stringify(registrations.value));

  successMessage.value = `Thank you ${form.name}, you are registered!`;

  // Reset the form
  form.name = "";
  form.email = "";
  form.eventId = "";
};

// Helper function to get event title by ID
const getEventTitle = (id) => {
  const event = events.value.find(e => e.id === id);
  return event ? event.title : "Unknown Event";
};
</script>
