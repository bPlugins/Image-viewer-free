// !Adjusted with post.scss
import './post.scss';

window.bpivbCopyAdminShortcode = id => {
	var input = document.querySelector('#bpivbAdminShortcode-' + id + ' input');
	var tooltip = document.querySelector('#bpivbAdminShortcode-' + id + ' .bpivb-tooltip');
	
	const showCopied = () => {
		tooltip.textContent = wp.i18n.__('Copied Successfully!', 'image-viewer');
		setTimeout(() => {
			tooltip.textContent = wp.i18n.__('Copy To Clipboard', 'image-viewer');
		}, 1500);
	};
	// For older browsers, and when the browser refuses the clipboard.
	const copySelection = () => {
		input.select();
		if (document.execCommand('copy')) {
			showCopied();
		}
	};

	if (navigator.clipboard) {
		navigator.clipboard.writeText(input.value).then(showCopied, copySelection);
	} else {
		copySelection();
	}
}
