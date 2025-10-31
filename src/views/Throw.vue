<script setup>
import { ref, onMounted } from 'vue';
import io from 'socket.io-client';
import TheThrowCanvas from "../components/TheThrowCanvas.vue";

const vx = ref(0);
const vy = ref(0);
const sx = ref(0);
const sy = ref(0);
const t = ref(0)

const speed = ref(15.3)
const mass = ref(1)
const friction = ref(0)
const angle = ref(45)
const wind = ref(0)

const isRunning = ref(false)

const socket = io('http://127.0.0.1:8000');
const startSimulation = () => {
  socket.emit('set_mass', { m: mass.value})
  socket.emit('set_my', { my: friction.value})
  socket.emit('set_speed', { vel: speed.value})
  socket.emit('set_angle', { theangle: angle.value})
  socket.emit('set_airspeed', { airspeed: wind.value})
  socket.emit('start2');
  isRunning.value = true;
};


const stopSimulation = () => {
  socket.emit('stop2');
  isRunning.value = false;
};


onMounted(() => {

  socket.on('data2', (data) => {
    vx.value = data.vx;
    vy.value = data.vy;
    sx.value = data.sx;
    sy.value = data.sy;
    t.value = data.t;
  });

});
</script>

<template>
  <TheThrowCanvas></TheThrowCanvas>
  <br>
  Speed
  <input type="number" placeholder="Speed" v-model="speed"><br>
  <button @click="startSimulation" :disabled="isRunning">Start</button>
  <button @click="stopSimulation" :disabled="!isRunning">Stopp</button>
  <br>
  Kg
  <input type="number" placeholder="mass" v-model="mass"><br>
  My
  <input type="number" placeholder="friction" v-model="friction"><br>
  Vinkel
  <input type="number" v-model="angle"><br>
  Vind
  <input type="number" v-model="wind"><br>
  <h1>Tid : {{ t }} s</h1>
  <p>Hastighet x: {{ vx }} m/s => ({{Math.round(vx*3.6)}} km/t)</p>
  <p>Hastighet y: {{ vy }} m/s => ({{Math.round(vy*3.6)}} km/t)</p>
  <p>høyde: {{ sy }} m</p>
  <p>Strekning: {{ sx }} m</p>
  <p>Lista: </p>
</template>

<style scoped>

</style>