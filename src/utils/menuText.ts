export function splitMenuDescription(description: string) {
  const marker = 'Approx.';
  const markerIndex = description.indexOf(marker);

  if (markerIndex === -1) {
    return {
      description,
      nutrition: '',
    };
  }

  return {
    description: description.slice(0, markerIndex).trim(),
    nutrition: description.slice(markerIndex).trim(),
  };
}
