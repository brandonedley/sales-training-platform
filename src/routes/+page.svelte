<script lang="ts">
	import { goto } from '$app/navigation';
	
	function startTraining() {
		goto('/courses');
	}
</script>

<div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
	<div class="container mx-auto px-4 py-16">
		<div class="max-w-4xl mx-auto text-center">
			<h1 class="text-5xl font-bold text-gray-900 mb-6">
				Sales Training Academy
			</h1>
			<p class="text-xl text-gray-700 mb-12">
				Master the art of sales with interactive courses designed to elevate your skills
			</p>
			
			<div class="bg-white rounded-lg shadow-lg p-8 mb-8">
				<h2 class="text-3xl font-semibold text-gray-800 mb-4">
					Featured Course: Active Listening
				</h2>
				<p class="text-gray-600 mb-6">
					Learn how to truly understand your prospects, build trust, and close deals faster 
					through the power of active listening.
				</p>
				<div class="flex justify-center gap-4 mb-6">
					<span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
						⏱️ 30 minutes
					</span>
					<span class="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
						📊 Interactive Quiz
					</span>
					<span class="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
						🎯 Real-world Examples
					</span>
				</div>
				<button 
					onclick={startTraining}
					class="bg-brand text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-dark transition-colors duration-200"
				>
					Start Learning Now
				</button>
			</div>
			
			<div class="grid md:grid-cols-3 gap-6 text-left">
				<div class="bg-white rounded-lg p-6 shadow">
					<h3 class="text-lg font-semibold mb-2">🎧 Active Listening</h3>
					<p class="text-gray-600">Master the foundation of successful sales conversations</p>
				</div>
				<div class="bg-white rounded-lg p-6 shadow opacity-60">
					<h3 class="text-lg font-semibold mb-2">🤝 Building Rapport</h3>
					<p class="text-gray-600">Coming Soon</p>
				</div>
				<div class="bg-white rounded-lg p-6 shadow opacity-60">
					<h3 class="text-lg font-semibold mb-2">💡 Discovery Techniques</h3>
					<p class="text-gray-600">Coming Soon</p>
				</div>
			</div>
		</div>
	</div>
</div>