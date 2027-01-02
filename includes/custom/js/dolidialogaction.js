(function (window, document) {
	'use strict';

	const allowedActions = new Set([
		'create',
		'update',
		'delete'
	]);

	function safeEndpoint(endpoint) {
		try {
			const resolved = new URL(endpoint, window.location.href);
			return resolved.origin === window.location.origin &&
				(resolved.protocol === 'http:' || resolved.protocol === 'https:')
				? resolved.href
				: null;
		} catch (error) {
			return null;
		}
	}

	function showLoading() {
		const loading = document.getElementById('DoliconnectLoadingModal');
		if (!loading) return;

		if (typeof window.doliconnectShowDialog === 'function') {
			window.doliconnectShowDialog('DoliconnectLoadingModal');
		} else if (typeof loading.showModal === 'function' && !loading.open) {
			loading.showModal();
		}
	}

	function hideLoading() {
		const loading = document.getElementById('DoliconnectLoadingModal');
		if (!loading) return;

		if (typeof window.doliconnectHideDialog === 'function') {
			window.doliconnectHideDialog('DoliconnectLoadingModal');
		} else if (typeof loading.close === 'function' && loading.open) {
			loading.close();
		}
	}

	function setResponseContent(id, value) {
		if (typeof value !== 'string') return;
		const element = document.getElementById(id);
		if (element) element.innerHTML = value;
	}

	window.doliModalAction = function (form, action, url) {
		if (!(form instanceof HTMLFormElement)) return;
		if (!allowedActions.has(action)) return;

		if (typeof form.checkValidity === 'function' && !form.checkValidity()) {
			if (typeof form.reportValidity === 'function') form.reportValidity();
			const firstInvalid = form.querySelector(':invalid');
			if (firstInvalid && typeof firstInvalid.focus === 'function') firstInvalid.focus();
			return;
		}

		const endpoint = safeEndpoint(url);
		if (!endpoint || form.dataset.doliSubmitting === 'true') return;

		form.dataset.doliSubmitting = 'true';

		form.querySelectorAll('input[type="hidden"][name="case"]').forEach(function (input) {
			input.remove();
		});
		const caseInput = document.createElement('input');
		caseInput.type = 'hidden';
		caseInput.name = 'case';
		caseInput.value = action;
		form.appendChild(caseInput);

		const modalId = form.elements.namedItem('modalid');
		const responseTarget = form.dataset.responseTarget || 'dolicontact-alert';
		const listTarget = form.dataset.listTarget || 'dolicontact-list';
		const formId = form.id.replace(/-form$/, '');
		const captchaTarget = form.dataset.captchaTarget || `${formId}-captcha`;
		showLoading();

		fetch(endpoint, {
			method: 'POST',
			cache: 'no-store',
			credentials: 'same-origin',
			headers: {
				'X-Requested-With': 'XMLHttpRequest'
			},
			body: new URLSearchParams(new FormData(form))
		})
			.then(function (response) {
				return response.json().catch(function () {
					throw new Error('Invalid JSON response');
				});
			})
			.then(function (payload) {
				if (!payload || typeof payload !== 'object') throw new Error('Invalid response');

				const data = payload.data && typeof payload.data === 'object' ? payload.data : {};
				setResponseContent(responseTarget, data.message);
				setResponseContent(listTarget, data.list);
				setResponseContent(captchaTarget, data.captcha);

				if (payload.success) {
					const redirect = form.dataset.successRedirect;
					if (redirect) {
						const safeRedirect = safeEndpoint(redirect);
						if (safeRedirect) {
							window.location.assign(safeRedirect);
							return;
						}
						console.error('Ignoring an unsafe password form redirect URL.');
					}

					const dialog = form.closest('dialog');
					if (dialog && typeof dialog.close === 'function' && dialog.open) {
						dialog.close();
					} else if (modalId && typeof modalId.value === 'string' && modalId.value) {
						const fallbackDialog = document.getElementById('doliModal' + modalId.value);
						if (fallbackDialog && typeof fallbackDialog.close === 'function' && fallbackDialog.open) {
							fallbackDialog.close();
						}
					}
				}
			})
			.catch(function () {
				setResponseContent(responseTarget,
					'<div class="alert theme-danger" role="alert">The action could not be completed.</div>');
			})
			.finally(function () {
				delete form.dataset.doliSubmitting;
				hideLoading();
			});
	};
})(window, document);