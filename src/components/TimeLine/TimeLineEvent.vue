<template>
    <div :class="['event', direction, { condensed }]" @mouseover="hover = true" @mouseleave="hover = false">
        <span class="date">{{ humanReadableDate }}</span>
        <h3>{{ name }}</h3>
        <div ref="content" class="content" :style="(condensed ? `height: ${contentHeight};` : '')">
            <p>{{ text }}</p>
            <a v-for="url in urls" :key="url.value" :href="url.value" target="_blank">{{ url.label }}</a>
        </div>
        <img v-if="condensed === false && icon !== null" class="icon" :src="icon" :alt="'Icon for event: ' + name" />
    </div>
</template>

<script setup lang="ts">
    import { computed, ref, useTemplateRef, watch } from 'vue';
    import type { Direction } from '@/components/types';
    import type { EventAttachment } from '@/repositories/types';

    const props = defineProps<{
        name: string;
        text: string;
        condensed: boolean;
        date: Date;
        icon: null | string;
        direction: Direction;
        urls: EventAttachment[];
        images: EventAttachment[];
    }>();

    // A fixed time zone keeps the prerendered date and the visitor's date the same.
    const dateFormat = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });

    const content = useTemplateRef('content');
    const hover = ref(false);
    const contentHeight = ref('0');

    const humanReadableDate = computed(() => dateFormat.format(props.date));

    watch(hover, (isHovered) => {
        if (props.condensed) {
            contentHeight.value = isHovered ? `${content.value?.scrollHeight ?? 0}px` : '0';
        }
    });
</script>

<style scoped lang="scss">
    @use 'sass:math';
    @use '@/assets/scss/variables' as *;

    $iconUnderflow: $eventDotSize * 0.15;

    .event {
        position: relative;
        display: block;
        padding: 1rem;
        width: calc(50% - #{$eventToTimelineMargin});
        background-color: $white;
        margin-bottom: 1rem;
        box-shadow: 0 6px 6px -6px rgba(0, 0, 0, 0.5);
        margin-top: -2rem;
        text-align: justify;

        &:after {
            display: block;
            content: '';
            width: $eventDotSize;
            height: $eventDotSize;
            background-color: $red;
            border-radius: math.div($eventDotSize, 2);
            border: $timelineWidth solid $red;
            position: absolute;
            top: calc(50% - (#{$eventDotSize} / 2));
            pointer-events: none;
        }

        .icon {
            position: absolute;
            width: $eventDotSize - $iconUnderflow;
            height: $eventDotSize - $iconUnderflow;
            top: calc(50% - #{math.div($eventDotSize - $iconUnderflow, 2)});
            z-index: 3;
        }

        &.left {
            float: left;
            text-align: right;

            &:after {
                right: -$eventToTimelineMargin - (math.div($eventDotSize, 2));
            }

            .icon {
                right: -$eventToTimelineMargin - (math.div($eventDotSize, 2)) + (math.div($iconUnderflow, 2));
            }

            p {
                text-align: justify;
            }
        }

        &.right {
            float: right;

            &:after {
                left: -$eventToTimelineMargin - (math.div($eventDotSize, 2));
            }

            .icon {
                left: -$eventToTimelineMargin - (math.div($eventDotSize, 2)) + (math.div($iconUnderflow, 2));
            }
        }

        &.condensed {
            width: calc(40% - #{$eventToTimelineMargin});
            box-shadow: 0 3px 6px -6px rgba(0, 0, 0, 0.5);
            margin-top: 0;

            &:after {
                width: $condensedEventDotSize;
                height: $condensedEventDotSize;
                border-radius: math.div($condensedEventDotSize, 2);
                top: calc(50% - (#{$condensedEventDotSize} / 2));
                background-color: $backgroundColor;
            }

            &.left {
                margin-left: calc(10% + 1px);

                &:after, .icon {
                    right: calc(-#{$eventToTimelineMargin} - (#{$condensedEventDotSize} / 2));
                }
            }

            &.right {
                margin-right: 10%;

                &:after {
                    left: calc(-#{$eventToTimelineMargin} - (#{$condensedEventDotSize} / 2));
                }
            }

            h3 {
                font-size: 1rem;
                font-style: italic;
                margin-bottom: 0;
            }

            .content {
                overflow: hidden;
                height: 0;
                transition: height 0.25s ease;

                p {
                    margin-top: 1rem;
                    font-size: 0.9rem;
                }

                a {
                    font-size: 0.8rem;
                }
            }
        }

        .date {
            font-style: italic;
            font-size: 0.8rem;
        }

        h3 {
            font-size: 1.4rem;
            margin-top: 0.5rem;
            margin-bottom: 0.8rem;
        }

        .content {

            a {
                display: inline-block;
                margin-top: 1rem;
                font-size: 0.9rem;
                font-style: italic;
                color: $black;

                &:hover, &:active {
                    color: $black;
                }

                &:not(:last-of-type) {

                    &:after {
                        display: inline-block;
                        content: '|';
                        padding: 0 0.5rem;
                    }
                }
            }

            img {
                display: none;
            }
        }
    }

    @media screen and (max-width: $mediumScreen) {

        .event {
            margin-top: 0;
            width: calc(100% - #{$timelineWidth - (math.div($eventDotSize, 2))} - #{$eventDotSize + (math.div($timelineWidth, 2))} - #{$sectionPadding});

            &.left, &.right {
                float: left;
                text-align: right;

                &:after {
                    left: unset;
                    right: -(math.div($eventDotSize - $timelineWidth, 2)) - $eventToTimelineMargin + $timelineSmallScreenRightOffset;
                }

                p {
                    text-align: justify;
                }

                .icon {
                    left: unset;
                    right: -$eventToTimelineMargin - (math.div($eventDotSize - $timelineWidth, 2)) + (math.div($iconUnderflow, 2)) + $timelineSmallScreenRightOffset;
                }
            }

            &.condensed {
                width: calc(70% - #{$timelineWidth - (math.div($eventDotSize, 2))} - #{$eventDotSize + (math.div($timelineWidth, 2))} - #{$sectionPadding});

                &.left, &.right {
                    margin-left: 30%;

                    &:after {
                        left: unset;
                        right: calc(-#{$eventToTimelineMargin} - #{math.div($condensedEventDotSize - $timelineWidth, 2)} + #{$timelineSmallScreenRightOffset});
                    }
                }
            }
        }
    }

    @media screen and (max-width: $smallScreen) {
        .event {

            &.condensed {
                width: calc(100% - #{$timelineWidth - (math.div($eventDotSize, 2))} - #{$eventDotSize + (math.div($timelineWidth, 2))} - #{$sectionPadding});

                &.left, &.right {
                    margin-left: 0;
                }

                .content {
                    height: auto !important;
                }
            }

            &.left, &.right {
                text-align: left;

                p {
                    text-align: left;
                }
            }
        }
    }
</style>
