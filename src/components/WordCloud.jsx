import React, { useEffect, useRef, useState } from 'react';
import cloud from 'd3-cloud';

const WordCloud = ({ words = [], aspectRatio = 0.65, minHeight = 280, maxHeight = 450 }) => {
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [layoutWords, setLayoutWords] = useState([]);

  // 1. Measure container width dynamically (with debounce to avoid layout thrashing)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let timeoutId;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;

      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const nextWidth = Math.floor(entry.contentRect.width);
        if (nextWidth > 0) {
          const nextHeight = Math.round(
            Math.max(minHeight, Math.min(maxHeight, nextWidth * aspectRatio))
          );
          setDimensions((prev) =>
            prev.width === nextWidth && prev.height === nextHeight
              ? prev
              : { width: nextWidth, height: nextHeight }
          );
        }
      }, 120);
    });

    observer.observe(el);
    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [aspectRatio, minHeight, maxHeight]);

  // 2. Recalculate d3-cloud layout whenever container size or words change
  useEffect(() => {
    const { width, height } = dimensions;
    if (!width || !height || !words || words.length === 0) return;

    // Scale font sizes proportionally to container width so mobile screens don't drop words
    const isMobile = width < 576;
    const minFont = isMobile ? 12 : 16;
    const maxFont = isMobile ? Math.max(28, width * 0.085) : 64;
    const maxVal = Math.max(...words.map((w) => w.value || 1), 1);

    const wordData = words.map((w) => ({
      text: w.text,
      size: Math.round(minFont + ((w.value || 1) / maxVal) * (maxFont - minFont)),
      color: w.color || '#3B82F6',
    }));

    const layout = cloud()
      .size([width, height])
      .words(wordData)
      .padding(isMobile ? 3 : 5)
      // Keep multi-word labels horizontal on narrow mobile screens so they fit cleanly
      .rotate((d) => (isMobile && d.text.length > 8 ? 0 : Math.random() > 0.5 ? 0 : 90))
      .font('Impact, sans-serif')
      .fontSize((d) => d.size)
      .on('end', (computedWords) => {
        setLayoutWords(computedWords);
      });

    layout.start();
  }, [words, dimensions]);

  const { width, height } = dimensions;

  return (
    <div ref={containerRef} className="w-100">
      {width > 0 && (
        <svg
          viewBox={`0 0 ${width} ${height}`}
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            border: '1px solid #eee',
            borderRadius: '8px',
          }}
        >
          <g transform={`translate(${width / 2}, ${height / 2})`}>
            {layoutWords.map((word, index) => (
              <text
                key={`${word.text}-${index}`}
                style={{
                  fontSize: `${word.size}px`,
                  fontFamily: 'Impact, sans-serif',
                  fill: word.color,
                  cursor: 'pointer',
                  userSelect: 'none',
                }}
                textAnchor="middle"
                transform={`translate(${word.x}, ${word.y}) rotate(${word.rotate})`}
                onClick={() => alert(`Clicked: ${word.text}`)}
              >
                {word.text}
              </text>
            ))}
          </g>
        </svg>
      )}
    </div>
  );
};

export default WordCloud;

