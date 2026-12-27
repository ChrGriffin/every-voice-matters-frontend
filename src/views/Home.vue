<template>
    <div>
        <main-nav/>
        <site-hero/>
        <summary-section/>
        <time-line-section/>
        <support-section/>
        <community-art-section/>
    </div>
</template>

<script setup lang="ts">
    import MainNav from '@/components/MainNav.vue';
    import SiteHero from '@/components/SiteHero.vue';
    import SummarySection from '@/components/SummarySection.vue';
    import TimeLineSection from '@/components/TimeLine/TimeLineSection.vue';
    import CommunityArtSection from '@/components/CommunityArt/CommunityArtSection.vue';
    import SupportSection from '@/components/Support/SupportSection.vue';
</script>
