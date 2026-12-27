<template>
    <section id="community-art" ref="section">
        <h2>Community Art</h2>
        <div class="row">
            <community-art-grid />
        </div>
    </section>
</template>

<script setup lang="ts">
    import { useTemplateRef } from 'vue';
    import CommunityArtGrid from '@/components/CommunityArt/CommunityArtGrid.vue';
    import { useParallax } from '@/composables/useParallax';

    useParallax(useTemplateRef('section'));
</script>

<style lang="scss" scoped>
    @use '@/assets/scss/variables' as *;

    .row {
        margin: 0 auto;
        max-width: $displayWidth;
    }

    section {
        position: relative;
        background-image: url('./../../assets/images/triangles.jpg');
        background-repeat: repeat;
        background-size: 60%;
        overflow: hidden;

        &:before {
            display: block;
            content: '';
            position: absolute;
            top: -25px;
            left: 0;
            width: 100%;
            height: 20px;
            box-shadow: 0 10px 10px -8px rgba(0, 0, 0, 0.5);
        }

        &:after {
            display: block;
            content: '';
            position: absolute;
            bottom: -25px;
            left: 0;
            width: 100%;
            height: 20px;
            box-shadow: 0 -10px 10px -8px rgba(0, 0, 0, 0.5);
        }
    }
</style>
