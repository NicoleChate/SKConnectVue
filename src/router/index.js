import { createRouter, createWebHistory } from "vue-router";

import Home from "../pages/Home.vue";
import Events from "../pages/Events.vue";
import AddEvent from "../pages/AddEvent.vue";
import EditEvent from "../pages/EditEvent.vue";
import EventDetails from "../pages/EventDetails.vue";
import Register from "../pages/Register.vue";
import ApiNews from "../pages/ApiNews.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/events", component: Events },
  { path: "/events/add", component: AddEvent },
  { path: "/events/edit/:id", component: EditEvent, props: true },
  { path: "/events/:id", component: EventDetails, props: true },
  { path: "/register", component: Register },
  { path: "/news", component: ApiNews },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
