import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import type { VueWrapper } from '@vue/test-utils';
import { defineComponent, nextTick } from 'vue';
import { useActiveSection } from '@/composables/useActiveSection';

class FakeIntersectionObserver {
    public static instances: FakeIntersectionObserver[] = [];

    public observed: string[] = [];
    public disconnect = vi.fn();

    constructor(
        private callback: (entries: unknown[]) => void,
        public options: IntersectionObserverInit,
    ) {
        FakeIntersectionObserver.instances.push(this);
    }

    public observe(element: Element): void {
        this.observed.push(element.id);
    }

    public report(changes: Record<string, boolean>): void {
        this.callback(Object.entries(changes).map(([id, isIntersecting]) => ({ target: { id }, isIntersecting })));
    }
}

const TestComponent = defineComponent({
    setup: () => ({ active: useActiveSection(['one', 'two'], 60) }),
    template: '<p>{{ active ?? "none" }}</p><section id="one" /><section id="two" />',
});

describe('useActiveSection', () => {

    let wrapper: VueWrapper;

    beforeEach(() => {
        FakeIntersectionObserver.instances = [];
        vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
        vi.stubGlobal('innerHeight', 800);
        wrapper = mount(TestComponent, { attachTo: document.body });
    });

    afterEach(() => {
        wrapper.unmount();
        vi.unstubAllGlobals();
    });

    it('watches each section at a line below the nav', () => {
        const [observer] = FakeIntersectionObserver.instances;

        expect(observer?.observed).toEqual(['one', 'two']);
        expect(observer?.options.rootMargin).toBe('-60px 0px -739px 0px');
    });

    it('follows the section that crosses the line', async () => {
        const [observer] = FakeIntersectionObserver.instances;
        expect(wrapper.find('p').text()).toBe('none');

        observer?.report({ one: true, two: false });
        await nextTick();
        expect(wrapper.find('p').text()).toBe('one');

        observer?.report({ one: false, two: true });
        await nextTick();
        expect(wrapper.find('p').text()).toBe('two');

        observer?.report({ two: false });
        await nextTick();
        expect(wrapper.find('p').text()).toBe('none');
    });

    it('recalculates the line when the window is resized', () => {
        vi.stubGlobal('innerHeight', 500);
        window.dispatchEvent(new Event('resize'));

        const [first, second] = FakeIntersectionObserver.instances;
        expect(first?.disconnect).toHaveBeenCalled();
        expect(second?.options.rootMargin).toBe('-60px 0px -439px 0px');
    });

    it('stops watching when the component is removed', () => {
        wrapper.unmount();
        window.dispatchEvent(new Event('resize'));

        expect(FakeIntersectionObserver.instances).toHaveLength(1);
        expect(FakeIntersectionObserver.instances[0]?.disconnect).toHaveBeenCalled();
    });
});
