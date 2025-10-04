import { Injectable, signal } from '@angular/core';


export type Section = {
  id: string;
  title: string;
  el: HTMLElement;
  index?: number;
}

@Injectable({
  providedIn: 'root'
})
export class SectionService {
  readonly sections = signal<Array<Section>>([]);
  readonly active = signal<string | null>(null);

  private observer: IntersectionObserver | null = null;
  private rootElem: HTMLElement | null = null;

  register(section: Omit<Section, 'index'>) {
    const newSection: Section = { ...section, index: this.sections().length };
    this.sections.update(s => [...s, newSection]);

    this.ensureObserver();
    if (this.observer) 
      this.observer.observe(newSection.el);

    return () => {
      if (this.observer) this.observer.unobserve(newSection.el);
      this.sections.update(s => s.filter(x => x.id !== newSection.id));
    };
  }

  private ensureObserver() {
    if (this.observer) 
      return;

    this.rootElem = document.querySelector(".main-body") as HTMLElement | null;

    const options: IntersectionObserverInit = {
      root: this.rootElem || null,
      rootMargin: '0px',
      // larger thresholds make the "most visible" section easier to pick
      threshold: [0.45, 0.6, 0.8],
    }

    this.observer = new IntersectionObserver((entries) => {
      const visible = entries.filter(e => e.isIntersecting);
      if (visible.length === 0)
        return;

      visible.sort((a,b) => b.intersectionRatio - a.intersectionRatio);
      const topHtmlElem = visible.at(0)?.target as HTMLElement;
      const topId = topHtmlElem.id || topHtmlElem.getAttribute('id') || null;
      if (topId)
        this.active.set(topId)
    }, options);

    this.sections().forEach((s) => this.observer?.observe(s.el));
  }

  scrollTo(id: string) {
    const s = this.sections().find(x => x.id === id);
    if (!s) return;
    // prefer element scrollIntoView — it respects nearest scroll container
    s.el.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });

    // update hash (optional): keeps linkable
    if (history && history.replaceState) {
      history.replaceState(null, '', `#${id}`);
    }
    this.active.set(id);
  }
}
