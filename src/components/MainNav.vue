<template>
    <nav>
        <ul>
            <li><a href="#summary" :class="{ 'is-active': activeSection === 'summary' }">Summary</a></li>
            <li><a href="#timeline" :class="{ 'is-active': activeSection === 'timeline' }">Timeline<span> of Events</span></a></li>
            <li><a href="#support" :class="{ 'is-active': activeSection === 'support' }">Support</a></li>
            <li><a href="#community-art" :class="{ 'is-active': activeSection === 'community-art' }"><span>Community </span>Art</a></li>
        </ul>
    </nav>
</template>

<script setup lang="ts">
    import { useActiveSection } from '@/composables/useActiveSection';

    const activeSection = useActiveSection(['summary', 'timeline', 'support', 'community-art']);
</script>

<style scoped lang="scss">
    @use '@/assets/scss/variables' as *;

    nav {
        background: $black;
        padding: 1rem 0;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        z-index: 99;

        ul {
            list-style: none;
            text-align: center;
            padding-left: 0;

            li {
                display: inline-block;
                padding-bottom: 0;

                &:first-child a {
                    margin-left: 0;
                }

                &:last-child a {
                    margin-right: 0;
                }

                a {
                    color: $white;
                    font-family: $titleFont;
                    text-decoration: none;
                    margin: 0 2rem;
                    font-size: 1.6rem;

                    &.is-active {
                        color: $red;
                    }

                    &:hover {
                        color: $yellow;
                    }
                }
            }
        }
    }

    @media screen and (max-width: $smallScreen) {

        nav ul li a {
            margin: 0 0.5rem;
            font-size: 1.4rem;

            span {
                display: none;
            }
        }
    }
</style>
