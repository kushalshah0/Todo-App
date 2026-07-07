export default function EmptyState({ filter, searchQuery }) {
  let message = 'No tasks yet';
  let sub = 'Add one above';

  if (searchQuery) {
    message = 'No tasks match your search';
    sub = 'Try a different keyword';
  } else if (filter !== 'all') {
    message = 'No tasks here';
    sub = 'Try switching filters';
  }

  return (
    <div className="text-center py-12 text-gray-400">
      <svg className="w-12 h-12 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
      <p className="text-lg font-medium">{message}</p>
      <p className="text-sm">{sub}</p>
    </div>
  );
}
