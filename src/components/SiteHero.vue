<template>
    <header>
        <h1>
            <span :class="{ visible: visibleLines >= 1 }">Every.</span><br/>
            <span :class="{ visible: visibleLines >= 2 }">Voice.</span><br/>
            <span :class="{ visible: visibleLines >= 3 }">Matters.</span>
        </h1>
    </header>
</template>

<script setup lang="ts">
    import { onMounted, ref } from 'vue';

    const LINE_DELAY = 1400;

    const visibleLines = ref(0);

    onMounted(() => {
        setTimeout(() => visibleLines.value = 1, LINE_DELAY);
        setTimeout(() => visibleLines.value = 2, (LINE_DELAY + 100) * 2);
        setTimeout(() => visibleLines.value = 3, (LINE_DELAY + 100) * 3);
    });
</script>

<style scoped lang="scss">
    @use '@/assets/scss/variables' as *;

    header {
        padding: 8rem 0 9rem;
        background: $black;
    }

    h1 {
        font-size: 12rem;
        color: $white;

        span {
            opacity: 0;

            &.visible {
                opacity: 1;
                transition: opacity 3s ease;
            }
        }
    }

    @media screen and (max-width: $smallScreen) {

        header {
            padding: 6rem 0 3rem;
        }

        h1 {
            font-size: 6rem;
        }
    }
</style>
