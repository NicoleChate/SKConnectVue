<template>
  <div class="card h-100">
    <img v-if="event.image" :src="event.image" class="card-img-top" alt="Event image">
    <div class="card-body">
      <h5 class="card-title">{{ event.title }}</h5>
      <p class="card-text">{{ event.description }}</p>
      <p class="text-muted">Date: {{ event.date }} | Time: {{ event.time }}</p>
      <button class="btn btn-success btn-sm me-2" @click="$emit('details')">Details</button>
      <button class="btn btn-warning btn-sm me-2" @click="$emit('edit')">Edit</button>
      <button class="btn btn-danger btn-sm" @click="$emit('delete')">Delete</button>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    event: Object,
  },
};
</script>
