// The MCP server category (cinema8-mcp PLAN §14.1, the D-W0 benchmark's page list). Hidden for the pilot: the root
// _meta.js and src/lib/launch.js decide whether it is listed; the order here is the one it is listed in at launch.
const meta = {
  '###start': { type: 'separator', title: 'Getting started' },
  connect: 'Connect an assistant',
  'connect-developer-tools': 'Connect developer tools',
  'connection-addresses': "Choose the assistant's tools",
  permissions: 'Permissions and approvals',
  using: 'Asking your assistant',
  '###what': { type: 'separator', title: 'What you can do' },
  'creative-studio': 'Creative Studio',
  widgets: 'Widgets',
  'media-and-publishing': 'Media and publishing',
  analytics: 'Analytics',
  'sharing-and-lead-capture': 'Sharing and lead capture',
  'ab-tests-and-crm': 'A/B tests and CRM deliveries',
  'users-and-roles': 'Users and roles',
  'ai-tools': 'AI tools',
  '###chat': { type: 'separator', title: 'More in the chat' },
  views: 'Views in the chat',
  skills: 'Skills',
  '###reference': { type: 'separator', title: 'Reference' },
  troubleshooting: 'Troubleshooting',
  limits: 'Limits',
  'safety-and-data': 'Safety and your data',
  tools: 'Tool reference',
  changelog: 'Changelog',
}

export default meta
