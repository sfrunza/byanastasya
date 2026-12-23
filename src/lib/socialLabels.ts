const platformLabels: Record<string, string> = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  linkedin: 'LinkedIn',
  x: 'X',
  email: 'Email',
  other: 'Link',
}

export function getSocialLabel(platform: string, custom?: string | null): string {
  if (custom) return custom
  return platformLabels[platform] ?? platform
}