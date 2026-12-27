<template>
    <div class="timeline">
        <div class="row" v-for="event in events" :key="event.name">
            <time-line-event :name="event.name"
                             :text="event.text"
                             :condensed="event.condensed"
                             :direction="getDirection(event)"
                             :date="event.time"
                             :icon="event.icon"
                             :urls="event.attachments.filter(filterUrls)"
                             :images="event.attachments.filter(filterImages)"/>
        </div>
    </div>
</template>

<script setup lang="ts">
    import TimeLineEvent from '@/components/TimeLine/TimeLineEvent.vue';
    import { Direction } from '@/components/types';
    import TimelineEventsRepository from '@/repositories/TimelineEventsRepository';
    import { EventAttachmentType } from '@/repositories/types';
    import type { Event, EventAttachment } from '@/repositories/types';

    const props = withDefaults(defineProps<{
        timelineEventsRepository?: Pick<TimelineEventsRepository, 'getEvents'>;
    }>(), {
        timelineEventsRepository: () => new TimelineEventsRepository(),
    });

    const events = props.timelineEventsRepository.getEvents();

    // Each uncondensed event switches sides; condensed events stay on the side of the one before.
    function getDirection(event: Event): Direction {
        const uncondensed = events
            .slice(0, events.indexOf(event) + 1)
            .filter(({ condensed }) => !condensed);

        return uncondensed.length % 2 === 0 ? Direction.right : Direction.left;
    }

    function filterUrls(attachment: EventAttachment): boolean {
        return attachment.type === EventAttachmentType.url;
    }

    function filterImages(attachment: EventAttachment): boolean {
        return attachment.type === EventAttachmentType.image;
    }
</script>

<style scoped lang="scss">
    @use 'sass:math';
    @use '@/assets/scss/variables' as *;

    .timeline {
        position: relative;

        &:after {
            content: '';
            display: block;
            position: absolute;
            top: 0;
            bottom: 0;
            left: calc(50% - (#{$timelineWidth} / 2));
            width: $timelineWidth;
            background: -webkit-linear-gradient(top, rgba($red, 0) 0.5%, rgba($red, 1) 3%, rgba($red, 1) 97%, rgba($red, 0) 99.5%);
            z-index: 1;
        }

        .row {
            position: relative;
            z-index: 2;

            &:first-child {

                .event {
                    margin-top: 2rem;
                }
            }

            &:last-child {

                .event {
                    margin-bottom: 2rem;
                }
            }
        }
    }

    @media screen and (max-width: $mediumScreen) {

        .timeline {

            &:after {
                left: unset;
                right: calc(#{$timelineWidth - (math.div($eventDotSize - $timelineWidth, 2))} + #{$sectionPadding * 2} + #{$timelineSmallScreenRightOffset});
            }
        }
    }
</style>
