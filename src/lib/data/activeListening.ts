export const activeListeningCourse = {
	id: 'active-listening',
	title: 'Active Listening',
	duration: '30 minutes',
	objective: `By the end of this course, you will:
• Understand what active listening really means (beyond "hearing").
• Learn how to use paraphrasing, clarifying, acknowledging, emotional labeling, and follow-up questions to uncover hidden pain points.
• Practice applying active listening skills in cold calls, discovery, and objection handling.
• Recognize how top sellers use listening to build trust, shorten sales cycles, and increase conversion rates.
• Know how to measure your own listening effectiveness in real calls.`,
	
	sections: [
		{
			id: 'definition',
			title: 'Definition',
			content: `Active listening is the skill of fully focusing on a prospect's words, tone, and intent — then demonstrating that understanding back to them. It goes beyond simply hearing what someone says.

**It requires:**
• **Attention** (no multitasking, no formulating your pitch while they talk)
• **Processing** (understanding both facts and feelings)
• **Response** (paraphrasing, clarifying, asking follow-ups)

Active listening is a skill and a discipline. New SDRs often think they're listening when they're actually just waiting to pitch. Top SDRs slow down, reflect what they heard, and invite the prospect to keep talking.`
		},
		{
			id: 'why-it-matters',
			title: 'Why It Matters in Sales',
			content: `• **Prospects are guarded:** If they sense you're only waiting to pitch, they'll give short, surface answers.
• **Deeper discovery = stronger deals:** Gong.io found that discovery calls where reps asked clarifying follow-ups were 36% more likely to advance to the next stage.
• **Shorter sales cycles:** HubSpot reports that deals close 23% faster when reps use active listening because they uncover decision criteria earlier.
• **Trust builder:** When a prospect hears you repeat their words back accurately, they think, "This rep gets me."`
		},
		{
			id: 'examples',
			title: 'Examples in Action',
			content: `### Parking (NetPark Cold Call):
**Prospect:** "Our cash collection takes forever."

❌ **Poor Listening:** "Our system's cheaper than what you're using." (ignores pain, rushes to pitch)

✅ **Active Listening:** "So reconciling cash is slow — is that mostly at the cashier booth or in the back office closeout?" (paraphrase + clarify → keeps them talking)

### Enterprise (GW Discovery):
**Prospect:** "Our Concur integration always breaks."

❌ **Poor Listening:** "Our integration is seamless." (defensive, self-focused)

✅ **Active Listening:** "That sounds stressful — especially when corporate travelers rely on it. What happens internally when the feed fails?" (emotional labeling + follow-up)`
		},
		{
			id: 'core-tools',
			title: 'Core Active Listening Tools',
			content: `### 1. Paraphrasing
Restating their message in your own words.
**Example:** Prospect: "Monthly parker renewals are a nightmare." Rep: "So managing renewals eats up staff time every month, right?"
**Why it works:** Shows you processed their meaning, not just their words.

### 2. Clarifying
Asking questions to make vague answers specific.
**Example:** Prospect: "The system is slow." Rep: "When you say slow, is that during reservations, or when drivers check in?"
**Why it works:** Prevents assumptions and opens doors for more detail.

### 3. Acknowledging
Validating their point without agreeing or disagreeing.
**Example:** "That makes sense. I've heard similar frustrations from other garages."
**Why it works:** Shows respect and encourages honesty.

### 4. Emotional Labeling
Naming the prospect's feelings.
**Example:** "Sounds like that's been frustrating for your team."
**Why it works:** Creates emotional safety and builds trust.

### 5. Follow-Up Questions
Digging deeper after an answer.
**Example:** "What happens when billing errors slip through?"
**Why it works:** Moves from surface-level complaints to real business pain (lost revenue, churn, client frustration).`
		},
		{
			id: 'tips',
			title: 'Tips from Top Sellers',
			content: `• Gong.io found top performers ask **3–4 follow-up questions** for every discovery question. Average reps only ask 1.
• HubSpot research shows prospects are **68% more likely** to feel "valued" when reps paraphrase and clarify.
• Top sellers **pause (2–3 seconds)** after a prospect finishes speaking — silence shows respect and invites elaboration.`
		},
		{
			id: 'combinations',
			title: 'How It Combines with Other Skills',
			content: `• **Active Listening + Rapport:** Build comfort first, then probe deeper without sounding pushy.
• **Active Listening + Empathy:** "So billing takes hours — that must be draining for your staff." (facts + feelings together).
• **Active Listening + EQ:** Keep calm when clarifying tough objections ("I hear budget's tight — what range did you expect?").`
		}
	],
	
	quiz: {
		questions: [
			{
				id: 'q1',
				type: 'text' as const,
				question: 'In your own words, define active listening.',
				sampleAnswer: 'Active listening is fully focusing on what someone is saying, processing both their words and emotions, and then proving you understood by paraphrasing, clarifying, or asking follow-up questions.'
			},
			{
				id: 'q2',
				type: 'multiple-choice' as const,
				question: 'Prospect: "Our cash handling is messy." Which is the best response?',
				options: [
					'Our system is cheaper.',
					'So cash handling eats staff time — how much?',
					'Okay.'
				],
				correctAnswer: 1,
				explanation: 'Option B paraphrases and asks for specifics, keeping the conversation going.'
			},
			{
				id: 'q3',
				type: 'text' as const,
				question: 'What is paraphrasing, and why does it matter?',
				sampleAnswer: 'Paraphrasing is restating their message in your own words. It matters because it shows understanding and builds trust.'
			},
			{
				id: 'q4',
				type: 'true-false' as const,
				question: 'Active listening is just memorizing details.',
				correctAnswer: false,
				explanation: "Active listening is about understanding and demonstrating that understanding, not just memorization."
			},
			{
				id: 'q5',
				type: 'text' as const,
				question: 'Prospect says: "We already have software." Write one paraphrase and one clarifying follow-up.',
				sampleAnswer: 'So you\'ve already got a tool in place — what part works well, and where do you see gaps?'
			},
			{
				id: 'q6',
				type: 'text' as const,
				question: '(Challenging) How can active listening shorten a sales cycle?',
				sampleAnswer: 'You uncover true decision drivers early, avoiding wasted time on irrelevant features.'
			},
			{
				id: 'q7',
				type: 'text' as const,
				question: '(Challenging) What hidden risks occur if you "pretend listen" (nodding without paraphrasing)?',
				sampleAnswer: 'Prospect feels ignored, gives shallow answers, and disengages.'
			}
		]
	},
	
	drills: [
		{
			id: 'drill1',
			title: 'Paraphrasing Practice',
			instruction: 'Record yourself asking, "What\'s your biggest operational challenge today?" Respond to three different possible answers with paraphrasing + follow-ups.'
		},
		{
			id: 'drill2',
			title: 'Discovery Analysis',
			instruction: 'Listen to a peer\'s recorded discovery. Write down all follow-up questions asked. Were there enough? Where could you have gone deeper?'
		}
	]
};