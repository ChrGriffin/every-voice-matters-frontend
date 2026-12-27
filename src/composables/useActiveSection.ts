import { onBeforeUnmount, onMounted, readonly, ref } from 'vue';
import type { Ref } from 'vue';

/**
 * Tracks which section sits at a line `offset` pixels below the top of the viewport.
 * The offset should be slightly more than the page's `scroll-padding-top`, so that
 * following a link to a section makes that section active.
 */
export function useActiveSection(ids: string[], offset = 62): Readonly<Ref<string | null>> {
    const active = ref<string | null>(null);
    const visible = new Set<string>();
    let observer: IntersectionObserver | undefined;

    function observe(): void {
        observer?.disconnect();
        visible.clear();

        // Shrink the observed area to a one pixel line.
        const bottom = Math.max(window.innerHeight - offset - 1, 0);
        observer = new IntersectionObserver((entries) => {
            entries.forEach(({ target, isIntersecting }) => {
                if (isIntersecting) {
                    visible.add(target.id);
                } else {
                    visible.delete(target.id);
                }
            });
            active.value = ids.findLast((id) => visible.has(id)) ?? null;
        }, { rootMargin: `-${offset}px 0px -${bottom}px 0px` });

        ids.forEach((id) => {
            const section = document.getElementById(id);
            if (section) {
                observer?.observe(section);
            }
        });
    }

    onMounted(() => {
        observe();
        window.addEventListener('resize', observe);
    });

    onBeforeUnmount(() => {
        observer?.disconnect();
        window.removeEventListener('resize', observe);
    });

    return readonly(active);
}
