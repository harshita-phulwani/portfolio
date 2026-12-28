import { CATEGORIES } from '../content/categories';

const color = {
  name: 'color', label: 'Accent colour', type: 'select', initial: '#2DD4BF',
  options: [['#2DD4BF', 'Red'], ['#A78BFA', 'Cream']], // saved under the codes of an earlier design
};

// Describes the two editable lists: how to show a row and which fields the form has.
export const collections = {
  projects: {
    label: 'Projects',
    singular: 'project',
    titleField: 'title',
    subtitleField: 'subtitle',
    fields: [
      { name: 'title', label: 'Title', required: true },
      { name: 'subtitle', label: 'Subtitle', required: true, hint: 'Short line under the title, e.g. Real-Time CV System' },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'categories', label: 'Filters', type: 'choices', options: CATEGORIES, hint: 'Visitors find the project under each filter you tick' },
      { name: 'tags', label: 'Tags', type: 'tags', hint: 'Separate with commas, e.g. Python, React' },
      { name: 'link', label: 'GitHub link', type: 'url', hint: 'Leave empty to hide the GitHub button' },
      { name: 'paperLink', label: 'Research paper link', type: 'url' },
      { name: 'badge', label: 'Badge', hint: 'Small ribbon on the card, e.g. Hackathon Runner-Up' },
      { name: 'highlight', label: 'Highlight this project', type: 'checkbox', hint: 'Shows it as a large card at the top, always visible' },
      color,
    ],
  },
  certifications: {
    label: 'Certifications',
    note: 'Certificates in the certificates folder on GitHub show on the website by themselves. Add one here only to change its details or order. To remove one, also delete its file on GitHub.',
    singular: 'certification',
    titleField: 'name',
    subtitleField: 'issuer',
    fields: [
      { name: 'name', label: 'Certification name', required: true },
      { name: 'issuer', label: 'Issuer', required: true, hint: 'e.g. Microsoft, IBM' },
      {
        name: 'status', label: 'Status', type: 'select', initial: 'Active',
        options: [['Active', 'Active'], ['In Progress', 'In Progress'], ['Expired', 'Expired']],
      },
      { name: 'link', label: 'Certificate link', type: 'url', hint: 'Not needed if you upload a file' },
      { name: 'file', label: 'Certificate file', type: 'file', hint: 'PDF or image, up to 4 MB. Opens instead of the link.' },
      color,
    ],
  },
};
