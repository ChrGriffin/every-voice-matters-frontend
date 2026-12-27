<template>
    <div ref="grid" class="grid" @load.capture="layout" @error.capture="layout">

        <community-art-item v-for="art in communityArt"
                            :key="art.image"
                            :image="art.image"
                            :label="art.description"
                            :author="art.author" />
    </div>
</template>

<script setup lang="ts">
    import type Masonry from 'masonry-layout';
    import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue';
    import CommunityArtItem from '@/components/CommunityArt/CommunityArtItem.vue';
    import CommunityArtRepository from '@/repositories/CommunityArtRepository';

    const props = withDefaults(defineProps<{
        communityArtRepository?: Pick<CommunityArtRepository, 'getArt'>;
    }>(), {
        communityArtRepository: () => new CommunityArtRepository(),
    });

    const communityArt = props.communityArtRepository.getArt();

    const grid = useTemplateRef('grid');
    let masonry: Masonry | undefined;

    // Items change height as their images load or fail, so the grid has to be laid out again.
    function layout(): void {
        masonry?.layout?.();
    }

    onMounted(async () => {
        // masonry-layout needs `window`, so it can't be imported while prerendering.
        const { default: MasonryLayout } = await import('masonry-layout');
        if (!grid.value) {
            return;
        }

        masonry = new MasonryLayout(grid.value, {
            itemSelector: '.item',
            columnWidth: '.item',
            gutter: 20,
            transitionDuration: 0,
        });
    });

    onBeforeUnmount(() => masonry?.destroy?.());
</script>

<style lang="scss" scoped>
    // Fallback layout until masonry takes over.
    .grid {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        column-gap: 20px;
    }
</style>
