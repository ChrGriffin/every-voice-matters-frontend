import { onMounted } from 'vue';
import type { ShallowRef } from 'vue';

export function useParallax(element: Readonly<ShallowRef<HTMLElement | null>>): void {
    onMounted(async () => {
        // Loaded here so it only ever runs in the browser, never while prerendering.
        const { jarallax } = await import('jarallax');
        if (element.value) {
            jarallax(element.value, { speed: 0.6 });
        }
    });
}
