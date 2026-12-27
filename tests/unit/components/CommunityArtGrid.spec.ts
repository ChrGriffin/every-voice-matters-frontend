import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import CommunityArtGrid from '@/components/CommunityArt/CommunityArtGrid.vue';
import CommunityArtItem from '@/components/CommunityArt/CommunityArtItem.vue';
import type { CommunityArt } from '@/repositories/types';

const communityArt: CommunityArt[] = [
    {
        image: 'http://somesite.com/animage.jpg',
        description: 'Image description',
        author: {
            name: 'Geralt of Rivia',
            url: 'https://geralt.of/rivia',
        },
    },
    {
        image: 'http://somesite.com/animage.jpeg',
        description: 'Image description',
        author: {
            name: 'Yennefer of Vengerberg',
            url: 'https://yennefer.of/vengerberg',
        },
    },
    {
        image: 'http://somesite.com/animage.png',
        description: 'Image description',
        author: {
            name: 'Triss Merigold',
            url: 'https://triss.merigold',
        },
    },
];

describe('CommunityArtGrid.vue', () => {

    it('renders a grid of community art', () => {

        const wrapper = mount(CommunityArtGrid, {
            props: {
                communityArtRepository: { getArt: () => communityArt },
            },
        });

        expect(wrapper.findAllComponents(CommunityArtItem)).toHaveLength(3);
        communityArt.forEach((art) => {
            expect(wrapper.find(`img[src="${art.image}"]`).exists()).toBe(true);
        });
    });
});
