const initializeStrengthIndicators = (Strength) => {
	document.querySelectorAll('.strength-bar').forEach((element) => {
		const input = element.closest('.form-floating')?.querySelector('input[type="password"]');
		if (!input) return;

		new Strength(element, {
			input,
			minLength: 10,
			weights: {
  				minLength: 1,        // Meets minimum length
  				extraLength: 1,      // 4+ characters over minimum
  				lowercase: 1,        // Contains lowercase letters
  				uppercase: 1,        // Contains uppercase letters
  				numbers: 1,          // Contains numbers
  				special: 1,          // Contains special characters
  				multipleSpecial: 1,  // Multiple special characters
  				longPassword: 1      // 16+ characters
			},
			messages: {
				weak: dolipassword_localize.strength_messages.weak,
				fair: dolipassword_localize.strength_messages.fair,
				good: dolipassword_localize.strength_messages.good,
				strong: dolipassword_localize.strength_messages.strong
			}
		});
	});
};

const loadStrengthIndicators = () => {
	import(dolipassword_localize.bootstrap_url)
		.then(({ Strength }) => initializeStrengthIndicators(Strength))
		.catch((error) => console.error('Unable to load password strength indicators.', error));
};

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', loadStrengthIndicators, { once: true });
} else {
	loadStrengthIndicators();
}
