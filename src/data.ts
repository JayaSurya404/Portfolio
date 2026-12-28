export const profile = {
  github: 'https://github.com/JayaSurya404',
  linkedin: 'https://www.linkedin.com/in/jayasurya404/',
  email: 'chitrasivakumar280@gmail.com',
}
export const sections = ['Home', 'Projects', 'Approach', 'About', 'Contact'] as const
export const asset = (name: string) =>
  (import.meta.env.MODE === 'portable' ? './public/' : './') + name
export const resume = asset('Jaya-Surya-GS-Resume.pdf')
export const projects = [
  {
    title: 'VoiceNexus',
    tag: 'AI',
    flow: [
      ['Plan the call', 'A sales rep reviews the details before dialling.'],
      ['Stream the audio', 'Fastify passes the Twilio call audio to Gemini Live.'],
      ['Review the follow-up', 'The rep can check the conversation behind each suggestion.'],
    ],
    repo: 'voicenexus',
    subtitle: 'AI voice agents for sales teams',
    problem:
      'A caller asks for a follow-up. How can a sales rep check exactly what the caller agreed to?',
    build:
      'The rep reviews a call plan before dialing. A Fastify gateway streams Twilio audio to Gemini Live. Each follow-up suggestion points back to the conversation so the rep can check it before acting.',
    tools: ['Next.js', 'Fastify', 'Twilio', 'Gemini Live', 'Supabase'],
  },
  {
    title: 'ClassMate AI',
    tag: 'AI',
    flow: [
      ['Share a page', 'The student chooses when to share the active tab.'],
      ['Ask a question', 'The side panel pairs the question with the captured text.'],
      ['Read alongside', 'The answer appears beside the original page.'],
    ],
    repo: 'classmate-ai',
    subtitle: 'A study assistant in a Chrome side panel',
    problem:
      'I wanted to ask questions about a textbook page without giving a browser extension access to my whole study session.',
    build:
      'The extension waits for the student to share the active page. Separate TypeScript modules handle page capture, prompts and AI requests. Provider credentials stay on the device.',
    tools: ['TypeScript', 'Chrome MV3', 'Next.js', 'pnpm'],
  },
  {
    title: 'InfraSight AI',
    tag: 'Hackathon',
    flow: [
      ['Join the records', 'Match survey scores to ward boundaries.'],
      ['Explore the map', 'Leaflet displays the wards in their geographic context.'],
      ['Inspect a ward', 'Select an area to see where access to basic services falls short.'],
    ],
    repo: 'TR-152-HackOrbit--',
    subtitle: 'HackOrbit · Urban infrastructure mapping',
    problem: 'Citywide averages can hide gaps in water or electricity access within a single ward.',
    build:
      'Our HackOrbit prototype brings survey results and geographic boundaries into a Leaflet workspace. Selecting a ward connects its map location with its infrastructure scores.',
    tools: ['Next.js', 'TypeScript', 'Leaflet'],
  },
  {
    title: 'LegalBridge India',
    tag: 'Hackathon',
    flow: [
      ['Extract facts', 'The workflow pulls key details from fictional case files.'],
      ['Check the evidence', 'Review flagged contradictions against the original documents.'],
      ['Review the draft', 'A lawyer checks the draft before deciding what to keep.'],
    ],
    repo: 'LegalBridge',
    subtitle: 'JCT SDG Hackathon · Legal document review',
    problem:
      'A lawyer reviewing a draft needs to trace each finding back to evidence in the case file.',
    build:
      'We built this JCT SDG Hackathon prototype around fictional case records. A 13-agent workflow extracts facts, flags contradictions and prepares drafts for a lawyer to verify. Role-based access limits who can view each record.',
    tools: ['Next.js', 'Python', 'FastAPI', 'PostgreSQL', 'Supabase'],
  },
  {
    title: 'LeadNexus',
    tag: 'Web',
    flow: [
      ['Capture an enquiry', 'Store the campaign source with the new lead.'],
      ['Track progress', 'Keep that source attached as the lead changes hands.'],
      ['Trace a conversion', 'Look up which campaign brought the customer in.'],
    ],
    repo: 'leadnexus',
    subtitle: 'Campaign tracking for a sales pipeline',
    problem:
      'When a lead changes hands, how does the team know which campaign first brought the customer in?',
    build:
      'I kept campaign data with the lead as it moves from first contact to conversion. The public page captures enquiries, and PostgreSQL row-level security separates each business’s records.',
    tools: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
  },
  {
    title: 'Violin.ai',
    tag: 'AI',
    flow: [
      ['Choose a model', 'Select the provider and model for the conversation.'],
      ['Check the input', 'The interface checks which attachment types the model accepts.'],
      ['Send a message', 'The client sends the request and keeps replies in the same thread.'],
    ],
    repo: 'violin404',
    subtitle: 'One chat interface for multiple AI providers',
    problem:
      'A model that handles a text question may not accept an image. How can the interface make that clear before an upload?',
    build:
      'I built a chat interface that tracks model capabilities, attachments and conversation threads. The client sends the selected provider and model with each request.',
    tools: ['Next.js', 'React', 'TypeScript'],
  },
] as const
export type Project = (typeof projects)[number]
export const categories = ['All', 'AI', 'Web', 'Hackathon'] as const
export const stops = [
  {
    city: 'Notice',
    language: 'கவனி',
    stage: 'Problem',
    time: 'Discovery',
    place: 'Spot the repeated task',
    body: 'I look for the step someone repeats every day, like copying the same details from a message into a spreadsheet.',
  },
  {
    city: 'Build',
    language: 'உருவாக்கு',
    stage: 'Prototype',
    time: 'Development',
    place: 'Make one task easier',
    body: 'I start with one useful feature. For a sales team, that might mean turning a new enquiry into a follow-up they can act on.',
  },
  {
    city: 'Refine',
    language: 'மேம்படுத்து',
    stage: 'Feedback',
    time: 'Iteration',
    place: 'Learn from real use',
    body: 'I pay attention to where people hesitate or switch back to their old routine. That tells me what to simplify next.',
  },
]
export const publications = [
  [
    'VoiceNexus',
    'IJCRT',
    'Oct 2026',
    'IJCRT2610550',
    'A multi-tenant AI voice agent platform for context-aware lead calling using real-time speech-to-speech models.',
  ],
  [
    'LeadNexus',
    'Journal of Technology',
    'Apr 2026',
    'JOT-9095',
    'A smart lead tracking and customer relationship management platform.',
  ],
  [
    'Pharmacy Customer Connect System',
    'Journal of Technology',
    'Dec 2025',
    'JOT-8521',
    'A system for connecting customers with local pharmacies.',
  ],
]
