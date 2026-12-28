// Two crossing bands of moving type that announce the next section.
export default function Round({ number, name }) {
  const line = (text) => Array.from({ length: 8 }, (_, i) => <span key={i}>{text}</span>);
  return (
    <div className="round" data-scroll aria-hidden="true">
      <div className="round-band back"><div>{line(name)}</div></div>
      <div className="round-band front"><div>{line(`Round ${number}`)}</div></div>
    </div>
  );
}
