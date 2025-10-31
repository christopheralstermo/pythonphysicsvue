<script setup>
import { ref, onMounted } from 'vue';
import io from 'socket.io-client';
import TheDropCanvas from "../components/TheDropCanvas.vue";


const v = ref(0);
const s = ref(0);
const t = ref(0);

const mass = ref(80)
const height = ref(1)

const isRunning = ref(false)

const socket = io('http://127.0.0.1:8000');
const startSimulation = () => {
  socket.emit('set_mass', { m: mass.value});
  socket.emit('set_fall', { height: height.value});
  socket.emit('start');
  isRunning.value = true
};


const stopSimulation = () => {
  socket.emit('stop');
  isRunning.value = false;    
};


onMounted(() => {

  socket.on('data', (data) => {
    v.value = data.v;
    s.value = data.s;
    t.value = data.t;
  });

});
</script>

<template>
  <button @click="$router.push({ name: 'Throw' })">Gå til Throw</button>
  <br>
  <TheDropCanvas></TheDropCanvas>
  <br>
  <input type="number" v-model="height">
  <button @click="startSimulation" :disabled="isRunning">Start</button>
  <button @click="stopSimulation" :disabled="!isRunning">Stopp</button>
  <input type="number" v-model="mass">
  <h1>Tid : {{ t }} s</h1>
  <p>Hastighet: {{ v }} m/s => ({{Math.round(v*3.6)}} km/t)</p>
  <p>Fallhøyde: {{ s }} m</p>
</template>