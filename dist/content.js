export const plans = [
  { id: 'free', label: 'Free', cents: 0, features: ['Ad-supported playback', 'Full listening previews', 'Saved track library'] },
  { id: 'plus', label: 'Plus', cents: 900, features: ['Full music catalog', 'Ad-free playback', 'Listening history'] },
  { id: 'studio', label: 'Studio', cents: 1900, features: ['Everything in Plus', 'Exclusive releases', 'High-quality playback'] }
];

export const creditPacks = [
  { id: 'credits25', credits: 25, cents: 300 },
  { id: 'credits100', credits: 100, cents: 900 },
  { id: 'credits250', credits: 250, cents: 1900 }
];

export const features = [
  { id: 'listeningHistory', name: 'Listening history', description: 'Keep a private list of your recently played tracks.', plan: 'plus' }
];

export const tracks = [
  { id: 'afterglow', title: 'Afterglow', artist: 'Circuit Atlas', album: 'An Open Window', length: 28, credits: 0, artwork: 'dawn' },
  { id: 'night-transit', title: 'Night Transit', artist: 'Circuit Atlas', album: 'Soft Signals', length: 36, credits: 10, artwork: 'night' },
  { id: 'glass-horizon', title: 'Glass Horizon', artist: 'Sable Current', album: 'Soft Signals', length: 34, credits: 10, artwork: 'ridge' }
];


export function eligible(plan, minimum) {
  const rank = plans.findIndex(item => item.id === plan);
  const required = plans.findIndex(item => item.id === minimum);
  return rank !== -1 && required !== -1 && rank >= required;
}

export function canPlay(account, track) {
  return track.credits === 0 || eligible(account?.plan, 'plus') || Boolean(account?.unlocked?.includes(track.id));
}
