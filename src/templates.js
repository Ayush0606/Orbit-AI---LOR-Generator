const ROLE_TEMPLATES = {
  'Graduate Admission': `Dear Admissions Committee,

I am writing to strongly recommend {applicantName} for admission to your {targetProgram || 'graduate program'} in {fieldDomain}. As {relationship} at {institution}, I have known {applicantName} for {durationKnown} and observed their academic growth and research potential.

{anecdote}

Notably, {strengths_sentence}

Given {applicantName}'s {recommendationStrength || 'strong'} preparation and clear focus on {fieldDomain}, I am confident they will thrive at {targetInstitution || 'your institution'}.

Sincerely,
{referrerName}
{referrerTitle}
{referrerEmail}`,

  'Software Engineer': `To whom it may concern,

I am pleased to recommend {applicantName} for the {targetProgram || 'Software Engineer'} role. In my role as {relationship} at {institution}, having worked with {applicantName} for {durationKnown}, I observed their technical skills, ownership of complex projects, and pragmatic problem-solving.

Key project highlights: {achievements}

{anecdote}

In addition to technical strengths, {strengths_sentence}

Please contact me at {referrerEmail} if you would like further details.

Best regards,
{referrerName}
{referrerTitle}`,

  'Research Intern': `Dear Research Team,

I am delighted to recommend {applicantName} for a research internship in {fieldDomain}. As {relationship} at {institution}, I supervised their work for {durationKnown} and saw rigorous methodology, curiosity, and initiative.

Representative achievements include: {achievements}

{anecdote}

{strengths_sentence}

I believe {applicantName} would make a strong contribution to your research projects.

Warmly,
{referrerName}
{referrerTitle}
{referrerEmail}`,

  'Job Application': `To the Hiring Manager,

I enthusiastically recommend {applicantName} for the position at {targetInstitution || 'your company'}. Having worked with them as {relationship} for {durationKnown} at {institution}, I observed consistent delivery, collaboration, and strong stakeholder communication.

Notable outcomes: {achievements}

{anecdote}

{strengths_sentence}

Sincerely,
{referrerName}
{referrerTitle}
{referrerEmail}`,

  'Data Science Intern': `Dear Hiring Committee,

I recommend {applicantName} for the Data Science Internship. During {durationKnown} at {institution}, they demonstrated analytical rigor, practical machine learning skills, and excellent data storytelling.

Project highlights: {achievements}

{anecdote}

{strengths_sentence}

Regards,
{referrerName}
{referrerTitle}
{referrerEmail}`
}

const TONAL_MODIFIERS = {
  'Formal': {
    opener: '',
    closer: '',
    strengthsStyle: (s) => `Their key strengths include ${s}.`,
  },
  'Academic': {
    opener: '',
    closer: '',
    strengthsStyle: (s) => `Notably, ${s} have been evident in their coursework and research endeavors.`,
  },
  'Friendly': {
    opener: `I hope this note finds you well.`,
    closer: `If you'd like to chat more about {applicantName}, I'm happy to.` ,
    strengthsStyle: (s) => `They really stand out for ${s}.`,
  },
  'Concise': {
    opener: '',
    closer: '',
    strengthsStyle: (s) => `${s}.`,
  }
}

export function renderTemplate({ tone='Formal', role='Graduate Admission', form={}}) {
  const tpl = ROLE_TEMPLATES[role] || ROLE_TEMPLATES['Graduate Admission']
  const modifier = TONAL_MODIFIERS[tone] || TONAL_MODIFIERS['Formal']
  const applicantName = form.applicantName || '[Applicant Name]'
  const relationship = form.relationship || '[Relationship]'
  const durationKnown = form.durationKnown || ''
  const institution = form.institution || ''
  const targetProgram = form.targetProgram || ''
  const targetInstitution = form.targetInstitution || ''
  const fieldDomain = form.fieldDomain || ''
  const observedQualities = form.observedQualities || ''
  const achievements = form.achievements || ''
  const softTraits = form.softTraits || ''
  const anecdote = form.anecdote || ''
  const referrerName = form.referrerName || ''
  const referrerTitle = form.referrerTitle || ''
  const referrerEmail = form.referrerEmail || ''
  const lorType = form.lorType || ''
  const recommendationStrength = form.recommendationStrength || ''

  // Build a strengths/qualities sentence from available pieces
  const qualityParts = []
  if (observedQualities) qualityParts.push(observedQualities)
  if (achievements) qualityParts.push(achievements)
  if (softTraits) qualityParts.push(softTraits)
  const strengths_combined = qualityParts.join('; ')
  const strengths_sentence = strengths_combined ? modifier.strengthsStyle(strengths_combined) : ''

  const examples = anecdote || form.examples || ''

  let letter = tpl
    .replace(/{applicantName}/g, applicantName)
    .replace(/{relationship}/g, relationship)
    .replace(/{durationKnown}/g, durationKnown)
    .replace(/{institution}/g, institution)
    .replace(/{targetProgram}/g, targetProgram)
    .replace(/{targetInstitution}/g, targetInstitution)
    .replace(/{fieldDomain}/g, fieldDomain)
    .replace(/{observedQualities}/g, observedQualities)
    .replace(/{achievements}/g, achievements)
    .replace(/{softTraits}/g, softTraits)
    .replace(/{anecdote}/g, examples || '(Specific anecdote or instance)')
    .replace(/{strengths_sentence}/g, strengths_sentence)
    .replace(/{referrerName}/g, referrerName || referrerTitle)
    .replace(/{referrerTitle}/g, referrerTitle)
    .replace(/{referrerEmail}/g, referrerEmail)
    .replace(/{lorType}/g, lorType)
    .replace(/{recommendationStrength}/g, recommendationStrength)
    .replace(/{name_placeholder}/g, referrerName || referrerTitle || relationship)

  if (modifier.opener) letter = modifier.opener + '\n\n' + letter
  if (modifier.closer) letter = letter + '\n\n' + modifier.closer.replace(/{applicantName}/g, applicantName)

  // For Concise tone, trim extra whitespace
  if (tone === 'Concise') {
    letter = letter.split('\n').map(l => l.trim()).filter(Boolean).join('\n\n')
  }

  return letter
}

export const AVAILABLE_ROLES = Object.keys(ROLE_TEMPLATES)
export const AVAILABLE_TONES = Object.keys(TONAL_MODIFIERS)
