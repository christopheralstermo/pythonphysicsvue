<template>
  <canvas ref="canvas" width="100" height="310"></canvas>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import io from 'socket.io-client';

const canvas = ref(null);
const socket = io('http://127.0.0.1:8000');

let theAccs = ref(0)

function theCanvasGame() {
  const c = canvas.value.getContext("2d");
  c.clearRect(0, 0, canvas.value.width, canvas.value.height);
  c.beginPath();
  c.fillStyle = 'red';
  c.arc(75, 50 + (theAccs.value*250), 10, 0, 6.29, false);
  c.fill();
  c.stroke();
}

onMounted(() => {
  canvas.value.width = 150;
  canvas.value.height = 310;

  socket.on('data', (data) => {
    theAccs.value = data.s;
    theCanvasGame();
  });

});
</script>

<style scoped>
canvas {
  border: 1px solid;
  background-color: #aaf5f5;
}
</style>