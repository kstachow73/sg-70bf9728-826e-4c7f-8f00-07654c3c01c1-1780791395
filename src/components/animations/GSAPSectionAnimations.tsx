// START: gsap-timeline-linked-section-animations
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface GSAPSectionAnimationsProps {
  children: React.ReactNode;
  className?: string;
}

export default function GSAPSectionAnimations({ 
  children, 
  className = "" 
}: GSAPSectionAnimationsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline>();

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const sections = container.querySelectorAll('[data-animate]');

    // Create master timeline
    const masterTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 1,
        onUpdate: (self) => {
          // Track scroll progress
          if (typeof window !== 'undefined' && window.gtag) {
            const progress = Math.round(self.progress * 100);
            if (progress % 25 === 0) { // Track at 25%, 50%, 75%, 100%
              window.gtag('event', 'section_animation_progress', {
                event_category: 'engagement',
                event_label: 'gsap_scroll_animation',
                value: progress
              });
            }
          }
        }
      }
    });

    // Animate each section sequentially
    sections.forEach((section, index) => {
      const animationType = section.getAttribute('data-animate');
      const delay = parseFloat(section.getAttribute('data-delay') || '0');
      const duration = parseFloat(section.getAttribute('data-duration') || '1');

      switch (animationType) {
        case 'fadeInUp':
          masterTimeline.fromTo(section, 
            { 
              opacity: 0, 
              y: 100,
              scale: 0.9
            },
            { 
              opacity: 1, 
              y: 0,
              scale: 1,
              duration,
              ease: "power3.out"
            },
            delay
          );
          break;

        case 'slideInLeft':
          masterTimeline.fromTo(section,
            {
              opacity: 0,
              x: -100,
              rotation: -5
            },
            {
              opacity: 1,
              x: 0,
              rotation: 0,
              duration,
              ease: "back.out(1.7)"
            },
            delay
          );
          break;

        case 'scaleIn':
          masterTimeline.fromTo(section,
            {
              opacity: 0,
              scale: 0,
              rotation: 180
            },
            {
              opacity: 1,
              scale: 1,
              rotation: 0,
              duration,
              ease: "elastic.out(1, 0.5)"
            },
            delay
          );
          break;

        case 'typewriter':
          const text = section.textContent || '';
          section.innerHTML = '';
          
          masterTimeline.to({}, {
            duration: text.length * 0.05,
            ease: "none",
            onUpdate: function() {
              const progress = this.progress();
              const currentLength = Math.floor(progress * text.length);
              section.innerHTML = text.slice(0, currentLength) + 
                (progress < 1 ? '<span class="animate-pulse">|</span>' : '');
            }
          }, delay);
          break;

        case 'morphIn':
          masterTimeline.fromTo(section,
            {
              opacity: 0,
              clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)"
            },
            {
              opacity: 1,
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
              duration,
              ease: "power2.inOut"
            },
            delay
          );
          break;

        default:
          // Default fade in
          masterTimeline.fromTo(section,
            { opacity: 0 },
            { opacity: 1, duration, ease: "power2.out" },
            delay
          );
      }

      // Add stagger effect for child elements
      const children = section.querySelectorAll('[data-stagger]');
      if (children.length > 0) {
        masterTimeline.fromTo(children,
          {
            opacity: 0,
            y: 30
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out"
          },
          delay + 0.2
        );
      }
    });

    timelineRef.current = masterTimeline;

    return () => {
      masterTimeline.kill();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

// Example usage component
export function AnimatedSection({ 
  children, 
  animation = "fadeInUp",
  delay = 0,
  duration = 1,
  className = ""
}: {
  children: React.ReactNode;
  animation?: string;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  return (
    <div 
      data-animate={animation}
      data-delay={delay}
      data-duration={duration}
      className={className}
    >
      {children}
    </div>
  );
}

// Staggered children component
export function StaggeredChildren({ 
  children, 
  className = "" 
}: { 
  children: React.ReactNode; 
  className?: string; 
}) {
  return (
    <div className={className}>
      {Array.isArray(children) 
        ? children.map((child, index) => (
            <div key={index} data-stagger>
              {child}
            </div>
          ))
        : <div data-stagger>{children}</div>
      }
    </div>
  );
}
