<template>
    <section id="support">
        <div class="row">
            <article>
                <boycott-blizzard />
            </article>

            <article>
                <free-hong-kong />
            </article>
        </div>
    </section>
</template>

<script setup lang="ts">
    import BoycottBlizzard from '@/components/Support/BoycottBlizzard.vue';
    import FreeHongKong from '@/components/Support/FreeHongKong.vue';
</script>

<style lang="scss" scoped>
    @use 'sass:math';
    @use '@/assets/scss/variables' as *;

    .row {
        max-width: $textWidth;
        margin: 0 auto;
        display: flex;
    }

    article {
        flex: 1;

        &:first-child {
            padding-right: math.div($sectionPadding, 2);
        }

        &:last-child {
            padding-left: math.div($sectionPadding, 2);
        }
    }

    @media screen and (max-width: $mediumScreen) {

        .row {
            display: block;
        }

        article {

            &:first-child {
                padding-right: 0;
            }

            &:last-child {
                padding-left: 0;
                margin-top: 3rem;
            }
        }
    }
</style>
