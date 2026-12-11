// The MCP server category (cinema8-mcp PLAN §14.1, the D-W0 benchmark's page list). Hidden for the pilot: the root
// _meta.js and src/lib/launch.js decide whether it is listed; the order here is the one it is listed in at launch.
const meta = {
  '###start': { type: 'separator', title: 'Getting started' },
  connect: 'Connect an assistant',
  permissions: 'Permissions and approvals',
  using: 'Using the MCP server',
  views: 'Views in the chat',
  skills: 'Skills',
  '###what': { type: 'separator', title: 'What you can do' },
  'creative-studio': 'Creative Studio',
  widgets: 'Widgets',
  'media-and-publishing': 'Media and publishing',
  analytics: 'Analytics',
  'sharing-and-lead-capture': 'Sharing and lead capture',
  'ab-tests-and-crm': 'A/B tests and CRM deliveries',
  'users-and-roles': 'Users and roles',
  'ai-tools': 'AI tools',
  '###reference': { type: 'separator', title: 'Reference' },
  tools: 'Tool reference',
  'safety-and-data': 'Safety and your data',
  troubleshooting: 'Troubleshooting',
  limits: 'Limits',
  changelog: 'Changelog',
}

export default meta
