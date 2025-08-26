<script lang="ts">
	import { emotionalIntelligenceCourse } from '$lib/data/emotionalIntelligence';
	import { goto } from '$app/navigation';
	import { progressStore } from '$lib/stores/progress.svelte';
	import { onMount } from 'svelte';
	
	let currentSection = $state(0);
	let showQuiz = $state(false);
	
	// Load existing progress
	onMount(() => {
		const progress = progressStore.getCourseProgress('emotional-intelligence');
		if (progress && progress.sectionsCompleted.length > 0) {
			// Resume from last section
			const lastSectionIndex = emotionalIntelligenceCourse.sections.findIndex(
				s => progress.sectionsCompleted.includes(s.id)
			);
			if (lastSectionIndex >= 0) {
				currentSection = Math.min(lastSectionIndex + 1, emotionalIntelligenceCourse.sections.length - 1);
			}
		}
	});
	
	function nextSection() {
		// Mark current section as completed
		progressStore.markSectionCompleted('emotional-intelligence', emotionalIntelligenceCourse.sections[currentSection].id);
		
		if (currentSection < emotionalIntelligenceCourse.sections.length - 1) {
			currentSection++;
			window.scrollTo(0, 0);
		} else {
			showQuiz = true;
			window.scrollTo(0, 0);
		}
	}
	
	function previousSection() {
		if (showQuiz) {
			showQuiz = false;
		} else if (currentSection > 0) {
			currentSection--;
			window.scrollTo(0, 0);
		}
	}
	
	function goToSection(index: number) {
		currentSection = index;
		showQuiz = false;
		window.scrollTo(0, 0);
	}
	
	function startQuiz() {
		goto('/courses/active-listening/quiz');
	}
</script>

<div class="min-h-screen bg-gray-50">
	<div class="container mx-auto px-4 py-8 max-w-4xl">
		<!-- Course Header -->
		<div class="bg-white rounded-lg shadow-md p-6 mb-6">
			<h1 class="text-3xl font-bold text-gray-900 mb-2">{emotionalIntelligenceCourse.title}</h1>
			<p class="text-gray-600 mb-4">Duration: {emotionalIntelligenceCourse.duration}</p>
			
			<!-- Progress Bar -->
			<div class="w-full bg-gray-200 rounded-full h-2 mb-4">
				<div 
					class="bg-brand h-2 rounded-full transition-all duration-300"
					style="width: {progressStore.getCompletionPercentage('emotional-intelligence', emotionalIntelligenceCourse.sections.length)}%"
				></div>
			</div>
			
			<!-- Completion Status -->
			{#if progressStore.isCourseCompleted('emotional-intelligence')}
				<div class="bg-green-100 border-l-4 border-green-500 p-2 mb-4">
					<p class="text-green-700 text-sm font-medium">
						✓ Course Completed! Quiz Score: {progressStore.getCourseProgress('emotional-intelligence')?.quizScore}%
					</p>
				</div>
			{/if}
			
			<!-- Section Navigation -->
			<div class="flex flex-wrap gap-2">
				{#each emotionalIntelligenceCourse.sections as section, i}
					<button
						onclick={() => goToSection(i)}
						class="px-3 py-1 text-sm rounded-lg transition-colors duration-200 {
							i === currentSection && !showQuiz 
								? 'bg-brand text-white' 
								: 'bg-gray-100 text-gray-700 hover:bg-gray-200'
						}"
					>
						{section.title}
					</button>
				{/each}
				<button
					onclick={() => { showQuiz = true; currentSection = emotionalIntelligenceCourse.sections.length; }}
					class="px-3 py-1 text-sm rounded-lg transition-colors duration-200 {
						showQuiz 
							? 'bg-brand text-white' 
							: 'bg-gray-100 text-gray-700 hover:bg-gray-200'
					}"
				>
					Quiz
				</button>
			</div>
		</div>
		
		<!-- Course Content -->
		{#if !showQuiz}
			<div class="bg-white rounded-lg shadow-md p-8">
				{#if currentSection === 0}
					<!-- Course Overview -->
					<div class="mb-8">
						<h2 class="text-2xl font-bold text-gray-900 mb-4">Course Objective</h2>
						<div class="prose prose-orange max-w-none">
							{@html emotionalIntelligenceCourse.objective.replace(/\n/g, '<br />').replace(/•/g, '<li>').replace(/By the end of this course, you will:/g, '<p>By the end of this course, you will:</p><ul class="list-disc pl-5">').concat('</ul>')}
						</div>
					</div>
				{/if}
				
				<!-- Section Content -->
				<div class="mb-8">
					<h2 class="text-2xl font-bold text-gray-900 mb-4">
						{emotionalIntelligenceCourse.sections[currentSection].title}
					</h2>
					<div class="prose prose-orange max-w-none">
						{@html emotionalIntelligenceCourse.sections[currentSection].content
							.replace(/\n\n/g, '</p><p class="mb-4">')
							.replace(/\n/g, '<br />')
							.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
							.replace(/### (.*?)(\n|<br \/>)/g, '<h3 class="text-xl font-semibold mt-6 mb-3">$1</h3>')
							.replace(/• /g, '<li>')
							.replace(/<li>(.*?)(<br \/>|<\/p>)/g, '<ul class="list-disc pl-5 mb-4"><li>$1</li></ul>')
							.replace(/❌ /g, '<span class="text-red-600 font-bold">✗ </span>')
							.replace(/✅ /g, '<span class="text-green-600 font-bold">✓ </span>')
							.replace(/^/, '<p class="mb-4">')
							.concat('</p>')
						}
					</div>
				</div>
				
				<!-- Navigation Buttons -->
				<div class="flex justify-between mt-8">
					<button
						onclick={previousSection}
						disabled={currentSection === 0}
						class="px-6 py-2 rounded-lg transition-colors duration-200 {
							currentSection === 0 
								? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
								: 'bg-gray-600 text-white hover:bg-gray-700'
						}"
					>
						Previous
					</button>
					<button
						onclick={nextSection}
						class="px-6 py-2 bg-brand text-white rounded-lg hover:bg-brand-dark transition-colors duration-200"
					>
						{currentSection === emotionalIntelligenceCourse.sections.length - 1 ? 'Go to Quiz' : 'Next Section'}
					</button>
				</div>
			</div>
		{:else}
			<!-- Quiz Introduction -->
			<div class="bg-white rounded-lg shadow-md p-8">
				<h2 class="text-2xl font-bold text-gray-900 mb-4">Ready for the Quiz?</h2>
				<p class="text-gray-700 mb-6">
					Test your understanding of Building Rapport with our interactive quiz. 
					You'll answer {emotionalIntelligenceCourse.quiz.questions.length} questions to demonstrate your mastery of the concepts.
				</p>
				
				<div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
					<p class="text-blue-800">
						<strong>Quiz Format:</strong><br />
						• Multiple choice questions<br />
						• True/False questions<br />
						• Open-ended reflection questions<br />
						• Immediate feedback on your answers
					</p>
				</div>
				
				<div class="flex justify-between">
					<button
						onclick={previousSection}
						class="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
					>
						Review Content
					</button>
					<button
						onclick={startQuiz}
						class="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 font-semibold"
					>
						Start Quiz
					</button>
				</div>
			</div>
		{/if}
		
		<!-- Drills Section -->
		{#if !showQuiz && currentSection === emotionalIntelligenceCourse.sections.length - 1}
			<div class="bg-yellow-50 border-l-4 border-yellow-500 p-6 mt-6 rounded-lg">
				<h3 class="text-xl font-semibold text-gray-900 mb-4">Practice Drills</h3>
				{#each emotionalIntelligenceCourse.drills as drill}
					<div class="mb-4">
						<h4 class="font-semibold text-gray-800">{drill.title}</h4>
						<p class="text-gray-700">{drill.instruction}</p>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</div>