<template>
    <home />
    <site-footer />
</template>

<script setup lang="ts">
    import SiteFooter from '@/components/SiteFooter.vue';
    import Home from '@/views/Home.vue';
</script>

<style lang="scss">
    @use 'css-reset-and-normalize/scss/reset-and-normalize';
    @use '@/assets/scss/variables' as *;

    html {
        scroll-behavior: smooth;
        scroll-padding-top: 60px; // height of the fixed nav

        @media (prefers-reduced-motion: reduce) {
            scroll-behavior: auto;
        }
    }

    @font-face {
        font-family: 'big-noodle-titling-oblique';
        src: url('./assets/fonts/big_noodle_titling_oblique.woff2') format('woff2'),
             url('./assets/fonts/big_noodle_titling_oblique.woff') format('woff');
        font-weight: normal;
        font-style: normal;
    }

    body {
        position: relative;
        background-color: $offWhite;
        min-height: 100vh;
        padding-bottom: 4rem;
    }

    #app {
        font-family: 'Roboto', sans-serif;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        text-align: center;
    }

    section {
        padding: $sectionPadding;
    }

    .row {
        &::after {
            content: '';
            display: table;
            clear: both;
        }
    }

    h1, h2 {
        font-family: $titleFont;
    }

    h2 {
        font-size: 4rem;
        line-height: 0.8;
        margin: 1rem 0 3rem;
    }

    .italic {
        font-style: italic;
        margin-bottom: 2rem;
    }

    p {
        line-height: 1.2;
        text-align: left;
        padding-bottom: 1rem;
    }

    ul {
        line-height: 1.2;
        text-align: left;
        list-style: disc;
        padding-left: 2rem;

        li {
            padding-bottom: 1rem;
        }
    }

    button {
        font-family: $titleFont;
        background-color: $black;
        color: $white;
        border: none;
        padding: 0.75rem 1rem;
        font-size: 1.4rem;

        &:hover {
            cursor: pointer;
            color: $yellow;
        }

        &:active {
            color: $red;
        }
    }

    section .timeline {
        padding-left: $sectionPadding;
        padding-right: $sectionPadding;
    }

    @media screen and (max-width: $smallScreen) {

        h2 {
            font-size: 2.6rem;
        }
    }
</style>
