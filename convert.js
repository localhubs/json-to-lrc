const fs = require('fs');

const data = JSON.parse(fs.readFileSync('lyrics.json', 'utf8'));

function formatTimeBracket(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const centis = Math.floor((seconds % 1) * 100);
  return `[${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${centis.toString().padStart(2, '0')}]`;
}

function formatTimeAngle(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const centis = Math.floor((seconds % 1) * 100);
  return `<${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${centis.toString().padStart(2, '0')}>`;
}

const lines = [];
let currentLine = [];

data.forEach(item => {
  if (item.text === '<SOL>') {
    currentLine = [];
  } else if (item.text === '<EOL>') {
    if (currentLine.length > 0) {
      lines.push([...currentLine]);
    }
  } else {
    currentLine.push({
      time: item.start,
      text: item.text
    });
  }
});

let lrcContent = '';
lines.forEach((line, index) => {
  const formattedLine = line.map((word, wordIndex) => {
    const timeStr = wordIndex === 0 
      ? formatTimeBracket(word.time) 
      : formatTimeAngle(word.time);
    return timeStr + word.text;
  });
  lrcContent += formattedLine.join(' ') + '\n';
});

fs.writeFileSync('output.lrc', lrcContent);
console.log('Converted to output.lrc');
