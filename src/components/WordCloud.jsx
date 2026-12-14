import React, { useEffect, useState } from 'react';
import cloud from 'd3-cloud';

const WordCloud = ({ words = [], width = 600, height = 400 }) => {
  const [layoutWords, setLayoutWords] = useState([]);

  useEffect(() => {
    if (!words || words.length === 0) return;

    /*(const wordData = words.map((w) => ({
      text: w.text,
      size: Math.max(14, Math.min(72, w.value * 5)),
      color: w.color || `hsl(${Math.random() * 360}, 70%, 50%)`,
    }));*/

    const scaleFactor = words.length > 15 ? 3 : 4.5;
    const wordData = words.map((w) => ({
      text: w.text,
      size: Math.max(14, Math.min(64, w.value * scaleFactor)),
      color: w.color,
    }));    

    const layout = cloud()
      .size([width, height])
      .words(wordData)
      .padding(5)
      //.rotate(() => (Math.random() > 0.5 ? 0 : 90))
      .rotate((d) => (d.text.length > 10 ? 0 : Math.random() > 0.5 ? 0 : 90))      
      .font('Impact, sans-serif')
      .fontSize((d) => d.size)
      .on('end', (computedWords) => {
        setLayoutWords(computedWords);
      });

    layout.start();
  }, [words, width, height]);

  return (
    <svg width={width} height={height} style={{ border: '1px solid #eee', borderRadius: '8px' }}>
      <g transform={`translate(${width / 2}, ${height / 2})`}>
        {layoutWords.map((word, index) => (
          <text
            key={index}
            style={{
              fontSize: `${word.size}px`,
              fontFamily: 'Impact, sans-serif',
              fill: word.color,
              cursor: 'pointer',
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
  );
};

export default WordCloud;