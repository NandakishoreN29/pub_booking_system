export default function EventCard({ ev, onBook }) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="text-lg font-semibold">{ev.name}</h3>
      <p className="text-sm text-gray-600">
        {ev.Pub?.name} • {ev.Pub?.location}
      </p>
      <p className="mt-1 text-sm">
        {ev.eventDate} • {ev.startTime}
      </p>
      <p className="mt-1">₹{Number(ev.price || 0).toFixed(2)}</p>
      <p className="text-sm text-gray-600">Seats: {ev.availableSeats}/{ev.totalSeats}</p>
      <button
        disabled={ev.availableSeats <= 0}
        onClick={() => onBook(ev)}
        className="mt-3 bg-blue-600 disabled:bg-gray-400 text-white px-3 py-1 rounded"
      >
        {ev.availableSeats > 0 ? 'Book' : 'Sold Out'}
      </button>
    </div>
  );
}
