import { MCP_SERVER_LISTED } from './launch.js'

// the home page's category cards; a hidden category's card is left out (launch.js)
export const folderMeta = [
  {
    slug: 'create-and-edit-videos',
    title: 'Create and edit videos',
    description: 'Get started easily with tools to upload, record and edit your videos.',
    icon: {
      src: '/icons/VideoCameraAddOutlined.svg',
      alt: 'Video camera add icon'
    }
  },
  {
    slug: 'host-manage-and-customise',
    title: 'Host, manage and customise',
    description: 'Organise your library, manage permissions and customise features like the video player for brand alignment.',
    icon: {
      src: '/icons/PlaySquareOutlined.svg',
      alt: 'Play square icon'
    }
  },
  {
    slug: 'engage-and-monetise',
    title: 'Engage and monetise',
    description: 'Add CTAs, forms and hotspots to turn your videos into sales funnels and generate leads.',
    icon: {
      src: '/icons/DollarCircleOutlined-1.svg',
      alt: 'Dollar circle icon'
    }
  },
  {
    slug: 'design-advanced-interactivity',
    title: 'Design advanced interactivity',
    description: 'Video branching, gamification, shoppable videos and more with Interaction Designer.',
    icon: {
      src: '/icons/EditWithCreativeStudio.svg',
      alt: 'Creative studio edit icon'
    }
  },
  {
    slug: 'share-videos-securely',
    title: 'Share videos securely',
    description: 'Publish, embed and stream your videos with secure sharing.',
    icon: {
      src: '/icons/ShareAltOutlined.svg',
      alt: 'Share icon'
    }
  },
  {
    slug: 'live-streaming',
    title: 'Live streaming',
    description: 'Go live from your browser, multistream to social platforms, host webinars with guests and engage your audience in real time.',
    icon: {
      src: '/icons/LiveStreamOutlined.svg',
      alt: 'Live stream broadcast icon'
    }
  },
  {
    slug: 'analyze-and-optimise',
    title: 'Analyze and optimise',
    description: 'Track performance and use analytics to grow your video strategy and improve ROI.',
    icon: {
      src: '/icons/Analytics.svg',
      alt: 'Analytics chart icon'
    }
  },
  {
    slug: 'integrations-and-third-party-platforms',
    title: 'Integrations and third-party platforms',
    description: 'Connect Cinema8 with LMS, CRM and ad platforms you already use for a streamlined workflow.',
    icon: {
      src: '/icons/ApiOutlined.svg',
      alt: 'API integration icon'
    }
  },
  {
    slug: 'mcp-server',
    title: 'MCP server for AI assistants',
    description: 'Connect Claude, ChatGPT and other AI assistants to your Cinema8 account.',
    listed: MCP_SERVER_LISTED,
    icon: {
      src: '/icons/RobotOutlined.svg',
      alt: 'Robot icon'
    }
  },
  {
    slug: 'advanced-tools-for-developers',
    title: 'Advanced tools for developers',
    description: 'Use APIs, webhooks and our widget environment to customise and scale your workflows.',
    icon: {
      src: '/icons/CodeOutlined.svg',
      alt: 'Code developer tools icon'
    }
  },
  {
    slug: 'accounts-and-billing',
    title: 'Accounts and billing',
    description: 'Manage subscriptions, payments and account settings.',
    icon: {
      src: '/icons/MyPlan.svg',
      alt: 'User account and billing icon'
    }
  }
].filter((f) => f.listed !== false);
