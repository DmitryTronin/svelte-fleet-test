import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Game } from './game.js';

describe('Game', () => {
	describe('Test 1: Constructor - Initialize new game with random word', () => {
		it('should create a new game with a random word from the word list', () => {
			const game = new Game();

			expect(game.index).toBeGreaterThanOrEqual(0);
			expect(game.answer).toBeDefined();
			expect(game.answer.length).toBe(5);
			expect(game.guesses).toEqual(['', '', '', '', '', '']);
			expect(game.answers).toEqual([]);
		});
	});

	describe('Test 2: Constructor - Deserialize game from cookie string', () => {
		it('should recreate game state from serialized cookie string', () => {
			// Format: index-guesses-answers
			const serialized = '0-aback abate adobe-xxxxx xxx__ xxxxx';
			const game = new Game(serialized);

			expect(game.index).toBe(0);
			expect(game.answer).toBe('aback');
			expect(game.guesses).toEqual(['aback', 'abate', 'adobe']);
			expect(game.answers).toEqual(['xxxxx', 'xxx__', 'xxxxx']);
		});

		it('should handle empty guesses and answers', () => {
			const serialized = '5--';
			const game = new Game(serialized);

			expect(game.index).toBe(5);
			expect(game.guesses).toEqual([]);
			expect(game.answers).toEqual([]);
		});
	});

	describe('Test 3: enter() - Valid guess with exact matches', () => {
		it('should mark all letters as exact match when guess equals answer', () => {
			// Create game with known answer (index 0 = "aback")
			const game = new Game('0------');

			const result = game.enter(['a', 'b', 'a', 'c', 'k']);

			expect(result).toBe(true);
			expect(game.answers[0]).toBe('xxxxx'); // All exact matches
			expect(game.guesses[0]).toBe('aback');
		});

		it('should mark correct letters in correct positions as exact match', () => {
			// Create game with answer "aback"
			const game = new Game('0------');

			const result = game.enter(['a', 'b', 'a', 't', 'e']); // "abate"

			expect(result).toBe(true);
			// a: exact (position 0 matches)
			// b: exact (position 1 matches)
			// a: exact (position 2 matches)
			// t: not in word
			// e: not in word
			expect(game.answers[0]).toBe('xxx__'); // a, b, a are exact matches
		});
	});

	describe('Test 4: enter() - Valid guess with close matches', () => {
		it('should mark letters that exist but in wrong position as close match', () => {
			// Create game with answer "aging" (index 38)
			const game = new Game('38------');

			const result = game.enter(['a', 'n', 'g', 'e', 'r']); // "anger"

			expect(result).toBe(true);
			// Answer: "aging" = a-g-i-n-g
			// Guess:  "anger" = a-n-g-e-r
			// a: exact (position 0 matches)
			// n: close (in word at position 3, but guessed at position 1)
			// g: close (in word at positions 1 and 4, matched to position 1)
			// e: not in word
			// r: not in word
			expect(game.answers[0]).toBe('xcc__');
		});

		it('should mark missing letters as neither exact nor close', () => {
			// Create game with answer "aback"
			const game = new Game('0------');

			const result = game.enter(['z', 'e', 'b', 'r', 'a']); // "zebra" - only 'b' and 'a' are in "aback"

			expect(result).toBe(true);
			// z: not in word (_)
			// e: not in word (_)
			// b: in word but wrong position (c)
			// r: not in word (_)
			// a: in word but wrong position (c)
			expect(game.answers[0]).toBe('__c_c');
		});
	});

	describe('Test 5: enter() - Handling duplicate letters correctly', () => {
		it('should handle duplicate letters when answer has one instance', () => {
			// Create game with answer "aback" (has 2 'a's and 1 'b', 'c', 'k')
			const game = new Game('0------');

			const result = game.enter(['b', 'o', 'o', 'k', 's']); // "books" - b and k are in answer

			expect(result).toBe(true);
			// b: close match (in answer but wrong position)
			// o: not in answer
			// o: not in answer
			// k: close match (in answer but wrong position)
			// s: not in answer
			expect(game.answers[0]).toBe('c__c_');
		});

		it('should mark only one as close when guessing duplicate letter that appears once', () => {
			// Let's use index 17 which is "acrid"
			const game = new Game('17------');

			const result = game.enter(['a', 'l', 'l', 'o', 'w']); // "allow" - only one 'a' in answer

			expect(result).toBe(true);
			// a: exact match (position 0)
			// l: not in answer
			// l: not in answer
			// o: not in answer
			// w: not in answer
			expect(game.answers[0]).toBe('x____');
		});
	});

	describe('Test 6: enter() - Reject invalid words', () => {
		it('should return false for words not in allowed list', () => {
			const game = new Game();

			const result = game.enter(['z', 'z', 'z', 'z', 'z']); // "zzzzz" not a valid word

			expect(result).toBe(false);
			expect(game.answers.length).toBe(0); // No answer added
		});

		it('should return false for non-words', () => {
			const game = new Game('0------');

			const result = game.enter(['q', 'w', 'e', 'r', 't']); // "qwert" not valid

			expect(result).toBe(false);
		});
	});

	describe('Test 7: toString() - Serialize game state to cookie format', () => {
		it('should serialize game state correctly', () => {
			const game = new Game('10------');
			game.enter(['a', 'b', 'o', 'd', 'e']); // "abode"
			game.enter(['a', 'b', 'o', 'u', 't']); // "about"

			const serialized = game.toString();

			// Format: index-guesses-answers
			expect(serialized).toContain('10-');
			expect(serialized).toContain('abode');
			expect(serialized).toContain('about');
		});

		it('should serialize new game with no guesses', () => {
			const game = new Game('5------');

			const serialized = game.toString();

			// Empty guesses array is serialized without spaces
			expect(serialized).toBe('5--');
		});

		it('should be able to deserialize its own serialized state', () => {
			const game1 = new Game('0------');
			game1.enter(['a', 'b', 'o', 'd', 'e']);

			const serialized = game1.toString();
			const game2 = new Game(serialized);

			expect(game2.index).toBe(game1.index);
			expect(game2.guesses).toEqual(game1.guesses);
			expect(game2.answers).toEqual(game1.answers);
			expect(game2.answer).toBe(game1.answer);
		});
	});
});
