import React, { useEffect, useRef } from 'react';

function ScrollingContent({ sections, setActiveImage }) {
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const intersectingSection = sections.find(
              (s) => s.id === entry.target.id
            );
            if (intersectingSection) {
              setActiveImage(intersectingSection.imageUrl);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.6,
      }
    );

    const refs = sectionRefs.current;
    refs.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      refs.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, [sections, setActiveImage]);

  return (
    <div className="w-full lg:flex-shrink-0 lg:py-24">
      <div className="h-48"></div>
      {sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          ref={(el) => (sectionRefs.current[index] = el)}
          className="min-h-[60vh] p-8 lg:p-12 flex flex-col justify-center"
        >
          <h2 className="text-4xl lg:text-5xl font-bold font-serif mb-4 text-slate-900 dark:text-white">
            {section.title}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg">
            {section.description}
          </p>
        </section>
      ))}
      <div className="h-48"></div>
    </div>
  );
}

export default ScrollingContent;

