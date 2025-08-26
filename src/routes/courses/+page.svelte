<script lang="ts">
	import { goto } from '$app/navigation';
	import { progressStore } from '$lib/stores/progress.svelte';
	
	const courses = [
		{
			id: 'active-listening',
			title: 'Active Listening',
			description: 'Master the skill of fully focusing on prospects to build trust and uncover pain points',
			duration: '30 minutes',
			modules: 6,
			available: true
		},
		{
			id: 'building-rapport',
			title: 'Building Rapport',
			description: 'Create genuine connections that open doors to meaningful sales conversations',
			duration: '30 minutes',
			modules: 8,
			available: true
		},
		{
			id: 'using-empathy',
			title: 'Using Empathy',
			description: 'Validate feelings, lower defenses, and deepen discovery through emotional intelligence',
			duration: '30 minutes',
			modules: 6,
			available: true
		},
		{
			id: 'emotional-intelligence',
			title: 'Emotional Intelligence (EQ)',
			description: 'Stay calm, read cues, and lead high-pressure conversations with composure',
			duration: '30 minutes',
			modules: 7,
			available: true
		},
		{
			id: 'overcoming-objections',
			title: 'Overcoming Objections',
			description: 'Turn resistance into discovery using the LACE framework',
			duration: '30 minutes',
			modules: 7,
			available: true
		}
	];
	
	function navigateToCourse(courseId: string) {
		goto(`/courses/${courseId}`);
	}
</script>

<div class="min-h-screen bg-gray-50">
	<div class="container mx-auto px-4 py-12">
		<div class="mb-8">
			<h1 class="text-4xl font-bold text-gray-900 mb-2">Sales Training Courses</h1>
			<p class="text-xl text-gray-600">Interactive courses to elevate your sales skills</p>
		</div>
		
		<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
			{#each courses as course}
				<div 
					class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200 {!course.available ? 'opacity-60' : ''}"
				>
					<div class="p-6">
						<h2 class="text-2xl font-semibold text-gray-800 mb-3">{course.title}</h2>
						<p class="text-gray-600 mb-4">{course.description}</p>
						
						<div class="flex gap-4 mb-4 text-sm">
							<span class="flex items-center text-gray-500">
								⏱️ {course.duration}
							</span>
							<span class="flex items-center text-gray-500">
								📚 {course.modules} modules
							</span>
						</div>
						
						{#if course.available}
							{@const progress = progressStore.getCourseProgress(course.id)}
							{@const completion = progressStore.getCompletionPercentage(course.id, course.modules)}
							
							{#if progress}
								<div class="mb-4">
									<div class="flex justify-between text-xs text-gray-600 mb-1">
										<span>Progress</span>
										<span>{completion}%</span>
									</div>
									<div class="w-full bg-gray-200 rounded-full h-2">
										<div 
											class="bg-green-500 h-2 rounded-full transition-all duration-300"
											style="width: {completion}%"
										></div>
									</div>
									{#if progressStore.isCourseCompleted(course.id)}
										<span class="text-xs text-green-600 mt-1 inline-block">
											✓ Completed
										</span>
									{/if}
								</div>
							{/if}
							<button
								onclick={() => navigateToCourse(course.id)}
								class="w-full bg-brand text-white py-2 px-4 rounded-lg hover:bg-brand-dark transition-colors duration-200"
							>
								Start Course
							</button>
						{:else}
							<button
								disabled
								class="w-full bg-gray-300 text-gray-500 py-2 px-4 rounded-lg cursor-not-allowed"
							>
								Coming Soon
							</button>
						{/if}
					</div>
				</div>
			{/each}
		</div>
	</div>
</div>