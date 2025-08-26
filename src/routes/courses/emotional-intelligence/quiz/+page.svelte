<script lang="ts">
	import { emotionalIntelligenceCourse } from '$lib/data/emotionalIntelligence';
	import { goto } from '$app/navigation';
	import { progressStore } from '$lib/stores/progress.svelte';
	
	interface Answer {
		questionId: string;
		answer: string | number | boolean;
	}
	
	let currentQuestion = $state(0);
	let answers = $state<Answer[]>([]);
	let showResults = $state(false);
	let score = $state(0);
	let feedback = $state<Record<string, { correct: boolean; explanation?: string }>>({});
	
	// Current answer state
	let selectedOption = $state<number | null>(null);
	let textAnswer = $state('');
	let booleanAnswer = $state<boolean | null>(null);
	
	const quiz = emotionalIntelligenceCourse.quiz;
	
	function submitAnswer() {
		const question = quiz.questions[currentQuestion];
		let answer: string | number | boolean = '';
		
		switch (question.type) {
			case 'multiple-choice':
				if (selectedOption !== null) {
					answer = selectedOption;
				}
				break;
			case 'text':
				answer = textAnswer.trim();
				break;
			case 'true-false':
				answer = booleanAnswer ?? false;
				break;
		}
		
		if (answer !== '' && answer !== null) {
			answers.push({ questionId: question.id, answer });
			
			// Check if answer is correct for scored questions
			if (question.type === 'multiple-choice' || question.type === 'true-false') {
				const isCorrect = answer === question.correctAnswer;
				feedback[question.id] = {
					correct: isCorrect,
					explanation: question.explanation
				};
			}
			
			// Move to next question or show results
			if (currentQuestion < quiz.questions.length - 1) {
				currentQuestion++;
				resetCurrentAnswer();
			} else {
				calculateScore();
				showResults = true;
			}
		}
	}
	
	function resetCurrentAnswer() {
		selectedOption = null;
		textAnswer = '';
		booleanAnswer = null;
	}
	
	function previousQuestion() {
		if (currentQuestion > 0) {
			currentQuestion--;
			// Load previous answer if it exists
			const prevAnswer = answers.find(a => a.questionId === quiz.questions[currentQuestion].id);
			if (prevAnswer) {
				const question = quiz.questions[currentQuestion];
				switch (question.type) {
					case 'multiple-choice':
						selectedOption = prevAnswer.answer as number;
						break;
					case 'text':
						textAnswer = prevAnswer.answer as string;
						break;
					case 'true-false':
						booleanAnswer = prevAnswer.answer as boolean;
						break;
				}
				// Remove the answer so it can be re-submitted
				answers = answers.filter(a => a.questionId !== question.id);
			}
		}
	}
	
	function calculateScore() {
		let correct = 0;
		let total = 0;
		
		quiz.questions.forEach(question => {
			if (question.type === 'multiple-choice' || question.type === 'true-false') {
				total++;
				const userAnswer = answers.find(a => a.questionId === question.id);
				if (userAnswer && userAnswer.answer === question.correctAnswer) {
					correct++;
				}
			}
		});
		
		score = total > 0 ? Math.round((correct / total) * 100) : 0;
		
		// Save score to progress store
		progressStore.setQuizScore('emotional-intelligence', score);
	}
	
	function retakeQuiz() {
		currentQuestion = 0;
		answers = [];
		showResults = false;
		score = 0;
		feedback = {};
		resetCurrentAnswer();
	}
	
	function finishQuiz() {
		goto('/courses/emotional-intelligence');
	}
</script>

<div class="min-h-screen bg-gray-50">
	<div class="container mx-auto px-4 py-8 max-w-3xl">
		{#if !showResults}
			<!-- Quiz Progress -->
			<div class="bg-white rounded-lg shadow-md p-6 mb-6">
				<div class="flex justify-between items-center mb-4">
					<h1 class="text-2xl font-bold text-gray-900">Emotional Intelligence Quiz</h1>
					<span class="text-gray-600">
						Question {currentQuestion + 1} of {quiz.questions.length}
					</span>
				</div>
				
				<!-- Progress Bar -->
				<div class="w-full bg-gray-200 rounded-full h-2">
					<div 
						class="bg-brand h-2 rounded-full transition-all duration-300"
						style="width: {((currentQuestion + 1) / quiz.questions.length) * 100}%"
					></div>
				</div>
			</div>
			
			<!-- Question Card -->
			{@const question = quiz.questions[currentQuestion]}
			<div class="bg-white rounded-lg shadow-md p-8">
				
				<div class="mb-6">
					{#if question.type === 'text' && question.id.includes('q6')}
						<span class="inline-block px-2 py-1 bg-orange-100 text-orange-800 text-sm rounded mb-2">
							Challenging
						</span>
					{:else if question.type === 'text' && question.id.includes('q7')}
						<span class="inline-block px-2 py-1 bg-orange-100 text-orange-800 text-sm rounded mb-2">
							Challenging
						</span>
					{/if}
					
					<h2 class="text-xl font-semibold text-gray-800">
						{question.question}
					</h2>
				</div>
				
				<!-- Answer Input -->
				<div class="mb-8">
					{#if question.type === 'multiple-choice' && question.options}
						<div class="space-y-3">
							{#each question.options as option, index}
								<label class="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors {
									selectedOption === index ? 'border-orange-500 bg-orange-50' : 'border-gray-200'
								}">
									<input
										type="radio"
										name="option"
										value={index}
										checked={selectedOption === index}
										onchange={() => selectedOption = index}
										class="mr-3 text-orange-600"
									/>
									<span class="text-gray-700">{option}</span>
								</label>
							{/each}
						</div>
					{:else if question.type === 'true-false'}
						<div class="space-y-3">
							<label class="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors {
								booleanAnswer === true ? 'border-orange-500 bg-orange-50' : 'border-gray-200'
							}">
								<input
									type="radio"
									name="boolean"
									value="true"
									checked={booleanAnswer === true}
									onchange={() => booleanAnswer = true}
									class="mr-3 text-orange-600"
								/>
								<span class="text-gray-700">True</span>
							</label>
							<label class="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors {
								booleanAnswer === false ? 'border-orange-500 bg-orange-50' : 'border-gray-200'
							}">
								<input
									type="radio"
									name="boolean"
									value="false"
									checked={booleanAnswer === false}
									onchange={() => booleanAnswer = false}
									class="mr-3 text-orange-600"
								/>
								<span class="text-gray-700">False</span>
							</label>
						</div>
					{:else if question.type === 'text'}
						<textarea
							bind:value={textAnswer}
							placeholder="Type your answer here..."
							class="w-full p-4 border border-gray-200 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-colors resize-none"
							rows="4"
						></textarea>
						{#if question.sampleAnswer}
							<details class="mt-2">
								<summary class="cursor-pointer text-sm text-orange-600 hover:text-orange-700">
									Show sample answer
								</summary>
								<p class="mt-2 p-3 bg-gray-50 rounded text-sm text-gray-700">
									{question.sampleAnswer}
								</p>
							</details>
						{/if}
					{/if}
				</div>
				
				<!-- Navigation -->
				<div class="flex justify-between">
					<button
						onclick={previousQuestion}
						disabled={currentQuestion === 0}
						class="px-6 py-2 rounded-lg transition-colors duration-200 {
							currentQuestion === 0 
								? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
								: 'bg-gray-600 text-white hover:bg-gray-700'
						}"
					>
						Previous
					</button>
					<button
						onclick={submitAnswer}
						disabled={(question.type === 'multiple-choice' && selectedOption === null) ||
								 (question.type === 'true-false' && booleanAnswer === null) ||
								 (question.type === 'text' && textAnswer.trim() === '')}
						class="px-6 py-2 rounded-lg transition-colors duration-200 {
							((question.type === 'multiple-choice' && selectedOption === null) ||
							 (question.type === 'true-false' && booleanAnswer === null) ||
							 (question.type === 'text' && textAnswer.trim() === ''))
								? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
								: 'bg-brand text-white hover:bg-brand-dark'
						}"
					>
						{currentQuestion === quiz.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
					</button>
				</div>
			</div>
		{:else}
			<!-- Results -->
			<div class="bg-white rounded-lg shadow-md p-8">
				<h1 class="text-3xl font-bold text-gray-900 mb-6 text-center">Quiz Complete!</h1>
				
				<!-- Score Display -->
				<div class="text-center mb-8">
					<div class="inline-flex items-center justify-center w-32 h-32 rounded-full {
						score >= 70 ? 'bg-green-100' : 'bg-yellow-100'
					}">
						<span class="text-4xl font-bold {
							score >= 70 ? 'text-green-700' : 'text-yellow-700'
						}">
							{score}%
						</span>
					</div>
					<p class="mt-4 text-lg text-gray-700">
						{#if score >= 70}
							Great job! You've demonstrated a solid understanding of Active Listening.
						{:else}
							Keep practicing! Review the content and try again to improve your score.
						{/if}
					</p>
				</div>
				
				<!-- Answer Review -->
				<div class="mb-8">
					<h2 class="text-xl font-semibold text-gray-800 mb-4">Your Answers</h2>
					<div class="space-y-4">
						{#each quiz.questions as question, i}
							{@const answer = answers.find(a => a.questionId === question.id)}
							{@const result = feedback[question.id]}
							
							<div class="border rounded-lg p-4 {
								result?.correct === true ? 'border-green-200 bg-green-50' : 
								result?.correct === false ? 'border-red-200 bg-red-50' : 
								'border-gray-200'
							}">
								<div class="flex items-start">
									<span class="font-semibold text-gray-700 mr-2">Q{i + 1}:</span>
									<div class="flex-1">
										<p class="text-gray-800 mb-2">{question.question}</p>
										
										{#if question.type === 'multiple-choice' && question.options}
											<p class="text-sm">
												Your answer: <span class="font-medium">
													{question.options[answer?.answer as number] || 'Not answered'}
												</span>
											</p>
											{#if result && !result.correct && typeof question.correctAnswer === 'number'}
												<p class="text-sm text-green-700 mt-1">
													Correct answer: {question.options[question.correctAnswer]}
												</p>
											{/if}
										{:else if question.type === 'true-false'}
											<p class="text-sm">
												Your answer: <span class="font-medium">
													{answer?.answer?.toString() || 'Not answered'}
												</span>
											</p>
											{#if result && !result.correct && question.correctAnswer !== undefined}
												<p class="text-sm text-green-700 mt-1">
													Correct answer: {question.correctAnswer.toString()}
												</p>
											{/if}
										{:else if question.type === 'text'}
											<p class="text-sm">Your answer:</p>
											<p class="text-sm italic bg-white p-2 rounded mt-1">
												"{answer?.answer || 'Not answered'}"
											</p>
											{#if question.sampleAnswer}
												<p class="text-sm mt-2">Sample answer:</p>
												<p class="text-sm italic bg-white p-2 rounded mt-1">
													"{question.sampleAnswer}"
												</p>
											{/if}
										{/if}
										
										{#if result?.explanation}
											<p class="text-sm mt-2 text-gray-600">
												💡 {result.explanation}
											</p>
										{/if}
									</div>
								</div>
							</div>
						{/each}
					</div>
				</div>
				
				<!-- Action Buttons -->
				<div class="flex justify-center gap-4">
					<button
						onclick={retakeQuiz}
						class="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
					>
						Retake Quiz
					</button>
					<button
						onclick={finishQuiz}
						class="px-6 py-3 bg-brand text-white rounded-lg hover:bg-brand-dark transition-colors duration-200"
					>
						Back to Course
					</button>
				</div>
			</div>
		{/if}
	</div>
</div>