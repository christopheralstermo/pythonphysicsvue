<template>
  <canvas ref="canvas" width="100" height="100"></canvas>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import io from 'socket.io-client';

const canvas = ref(null);
const socket = io('http://127.0.0.1:8000');

let theAccsX = ref(0)
let theAccsY = ref(0)

function theCanvasGame() {
  const c = canvas.value.getContext("2d");
  //c.clearRect(0, 0, canvas.value.width, canvas.value.height);
  c.beginPath();
  c.fillStyle = 'red';
  c.arc(25 + (theAccsX.value*30), 195 - (theAccsY.value*25), 3, 0, 6.29, false);
  c.fill();
  c.stroke();
}

onMounted(() => {
  canvas.value.width = 750;
  canvas.value.height = 200;

  theCanvasGame(); 

  socket.on('data2', (data) => {
    theAccsX.value = data.sx;
    theAccsY.value = data.sy;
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