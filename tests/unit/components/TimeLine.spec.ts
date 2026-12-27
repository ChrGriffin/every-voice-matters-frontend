import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import TimeLine from '@/components/TimeLine/TimeLine.vue';
import TimeLineEvent from '@/components/TimeLine/TimeLineEvent.vue';
import type { Event } from '@/repositories/types';

const events: Event[] = [
    {
        name: 'Geralt of Rivia',
        text: '',
        condensed: false,
        time: new Date('October 8, 2019 11:13:00'),
        icon: null,
        attachments: [],
    },
    {
        name: 'Yennefer of Vengerberg',
        text: '',
        condensed: true,
        time: new Date('October 8, 2019 16:42:00'),
        icon: null,
        attachments: [],
    },
    {
        name: 'Triss Merigold',
        text: '',
        condensed: true,
        time: new Date('October 9, 2019 11:13:00'),
        icon: null,
        attachments: [],
    },
    {
        name: 'Cirilla',
        text: '',
        condensed: false,
        time: new Date('October 9, 2019 11:47:00'),
        icon: null,
        attachments: [],
    },
    {
        name: 'Emhyr var Emris',
        text: '',
        condensed: true,
        time: new Date('October 10, 2019 11:13:00'),
        icon: null,
        attachments: [],
    },
];

describe('TimeLine.vue', () => {

    it('renders a timeline of events from the repository', () => {

        const wrapper = mount(TimeLine, {
            props: {
                timelineEventsRepository: { getEvents: () => events },
            },
        });

        expect(wrapper.findAllComponents(TimeLineEvent)).toHaveLength(5);
        events.forEach((event) => {
            expect(wrapper.text()).toContain(event.name);
        });
    });

    it('changes event direction after an uncondensed event', () => {

        const wrapper = mount(TimeLine, {
            props: {
                timelineEventsRepository: { getEvents: () => events },
            },
        });

        let expectation = 'right';
        const pageEvents = wrapper.findAllComponents(TimeLineEvent);
        expect(pageEvents).toHaveLength(5);

        pageEvents.forEach((pageEvent) => {
            if (!pageEvent.props('condensed')) {
                expectation = (expectation === 'right' ? 'left' : 'right');
            }

            expect(pageEvent.props('direction')).toBe(expectation);
        });
    });
});
