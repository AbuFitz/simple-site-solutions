export const FAQ_ITEMS: { q: string; a: React.ReactNode }[] = [
  { q: 'Can I choose my barber?', a: 'Yes. Choose Marcus, Theo or Jonah, or pick “Any available barber” to see the first suitable time.' },
  { q: 'Where are you?', a: '12 Foundry Lane, Sampleton, SM1 2AB.' },
  { q: 'Can I move my appointment?', a: 'Open My bookings to check available times and the cutoff. Changes inside the cutoff go to the studio for review.' },
  { q: 'Are children welcome?', a: 'Yes, all ages are welcome.' },
  { q: 'Do I need to book?', a: 'Walk-ins are welcome when there is a free chair. Booking a time means you know your slot.' },
];

export function Faq({ items = FAQ_ITEMS }: { items?: typeof FAQ_ITEMS }) {
  return (
    <div className="faq">
      {items.map((i) => (
        <details key={i.q}>
          <summary>{i.q}</summary>
          <div className="answer">{i.a}</div>
        </details>
      ))}
    </div>
  );
}
