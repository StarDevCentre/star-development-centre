export const formats = ['One-off session', 'Recurring coaching', 'Not sure yet'] as const;
export const venues = ['At STAR', 'At our club', 'Either location'] as const;
export type CoachingEnquiryData = {
  club: string;
  contact: string;
  email: string;
  team: string;
  format: (typeof formats)[number];
  venue: (typeof venues)[number];
  details: string;
};
export function buildCoachingEnquiry(data: CoachingEnquiryData): string {
  const subject = 'STAR Pro coaching enquiry';
  const body = [
    'Hello STAR,',
    '',
    'I would like to discuss supplementary team coaching.',
    '',
    'Club/team: ' + data.club.trim(),
    'Contact: ' + data.contact.trim(),
    'Contact email: ' + data.email.trim(),
    'Team / age group: ' + data.team.trim(),
    'Coaching format: ' + data.format,
    'Venue preference: ' + data.venue,
    'Coaching requirements: ' + (data.details.trim() || 'To be discussed'),
    '',
    'Please contact me to discuss availability and pricing.',
  ].join('\n');
  return 'mailto:coachdmp7@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}
