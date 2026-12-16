<script setup>
import { ref } from 'vue';

// items: [{ q, a: [paragraphs], list?: [bullets], after?: [paragraphs] }]
defineProps({
  items: { type: Array, required: true }
});

const openIndex = ref(0);

const toggle = (index) => {
  openIndex.value = openIndex.value === index ? -1 : index;
};
</script>

<template>
  <div class="faq-list">
    <div
      v-for="(faq, index) in items"
      :key="faq.q"
      class="faq-item"
      :class="{ open: openIndex === index }"
    >
      <button
        class="faq-question"
        type="button"
        :aria-expanded="openIndex === index"
        @click="toggle(index)"
      >
        <span>{{ faq.q }}</span>
        <span class="faq-toggle" aria-hidden="true">{{ openIndex === index ? '−' : '+' }}</span>
      </button>
      <div v-show="openIndex === index" class="faq-answer">
        <p v-for="paragraph in faq.a" :key="paragraph">{{ paragraph }}</p>
        <ul v-if="faq.list">
          <li v-for="item in faq.list" :key="item">{{ item }}</li>
        </ul>
        <p v-for="paragraph in faq.after || []" :key="paragraph">{{ paragraph }}</p>
      </div>
    </div>
  </div>
</template>
