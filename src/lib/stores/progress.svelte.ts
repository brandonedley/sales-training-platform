import { browser } from '$app/environment';

interface CourseProgress {
	sectionsCompleted: string[];
	quizScore?: number;
	lastAccessed: Date;
	completed: boolean;
}

interface UserProgress {
	[courseId: string]: CourseProgress;
}

class ProgressStore {
	private progress = $state<UserProgress>({});
	private readonly STORAGE_KEY = 'training-progress';
	
	constructor() {
		// Load progress from localStorage on initialization
		if (browser) {
			const stored = localStorage.getItem(this.STORAGE_KEY);
			if (stored) {
				try {
					const parsed = JSON.parse(stored);
					// Convert date strings back to Date objects
					Object.keys(parsed).forEach(courseId => {
						if (parsed[courseId].lastAccessed) {
							parsed[courseId].lastAccessed = new Date(parsed[courseId].lastAccessed);
						}
					});
					this.progress = parsed;
				} catch (e) {
					console.error('Failed to parse stored progress:', e);
				}
			}
		}
	}
	
	private saveToStorage() {
		if (browser) {
			localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.progress));
		}
	}
	
	getCourseProgress(courseId: string): CourseProgress | undefined {
		return this.progress[courseId];
	}
	
	markSectionCompleted(courseId: string, sectionId: string) {
		if (!this.progress[courseId]) {
			this.progress[courseId] = {
				sectionsCompleted: [],
				lastAccessed: new Date(),
				completed: false
			};
		}
		
		// Only add if not already present (prevent duplicates)
		if (!this.progress[courseId].sectionsCompleted.includes(sectionId)) {
			this.progress[courseId].sectionsCompleted.push(sectionId);
			this.progress[courseId].lastAccessed = new Date();
			this.saveToStorage();
		}
	}
	
	setQuizScore(courseId: string, score: number) {
		if (!this.progress[courseId]) {
			this.progress[courseId] = {
				sectionsCompleted: [],
				lastAccessed: new Date(),
				completed: false
			};
		}
		
		this.progress[courseId].quizScore = score;
		this.progress[courseId].lastAccessed = new Date();
		
		// Mark course as completed if quiz score is 70% or higher
		if (score >= 70) {
			this.progress[courseId].completed = true;
		}
		
		this.saveToStorage();
	}
	
	getCompletionPercentage(courseId: string, totalSections: number): number {
		const courseProgress = this.progress[courseId];
		if (!courseProgress) return 0;
		
		// Ensure unique sections only
		const uniqueSections = new Set(courseProgress.sectionsCompleted);
		const sectionsCompleted = Math.min(uniqueSections.size, totalSections); // Cap at actual total
		const quizCompleted = courseProgress.quizScore !== undefined ? 1 : 0;
		const total = totalSections + 1; // +1 for quiz
		
		
		const percentage = Math.round(((sectionsCompleted + quizCompleted) / total) * 100);
		return Math.min(percentage, 100); // Cap at 100%
	}
	
	isCourseCompleted(courseId: string): boolean {
		return this.progress[courseId]?.completed || false;
	}
	
	resetCourseProgress(courseId: string) {
		delete this.progress[courseId];
		this.saveToStorage();
	}
	
	// Debug method to clear all progress
	clearAllProgress() {
		this.progress = {};
		this.saveToStorage();
	}
	
	getAllProgress(): UserProgress {
		return this.progress;
	}
}

// Create a singleton instance
export const progressStore = new ProgressStore();